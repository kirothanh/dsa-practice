# 211. Design Add and Search Words Data Structure · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/design-add-and-search-words-data-structure/) · Topic: [Tries](../../README.md) · ▶ [Visualizer: trie](https://kirothanh.github.io/dsa-practice/viz.html?id=trie) · ✍️ [practice](../../practice/0211-design-add-and-search-words-data-structure/)

## Problem in one sentence
A trie whose `search` pattern may contain `.`, which matches **any one** letter.

## Key insight: trie + DFS at the wildcard
For a normal letter follow one child. For `.` try **every** child: branching recursion (backtracking on the trie).

```text
words: bad, dad, mad        search(".ad")
           root
        /   |   \
       b    d    m        '.' → try b, d, m
       |    |    |
       a    a    a        'a' → follow a
       |    |    |
       d*   d*   d*       'd' → follow d, isEnd ✓ → true (on the first branch)
```
Return `true` as soon as any branch succeeds.

## Complexity
`addWord`: O(L). `search`: O(L) without dots; worst case O(26^d · L) with d dots (still fast because LeetCode limits dots to 2).

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 211`
