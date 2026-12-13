# 49. Group Anagrams · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/group-anagrams/) · Topic: [Arrays & Hashing](../../README.md) · ✍️ Try it first: [practice](../../practice/0049-group-anagrams/)

## Problem in one sentence
Group the words that are anagrams of each other (same letters, any order).

## Key insight: a canonical key
All anagrams must map to the **same key**, and non-anagrams to different keys. Two good keys:

| Key | Example for "eat" | Cost per word (length k) |
|---|---|---|
| sorted letters | `"aet"` | O(k log k) |
| letter-count signature | `"1#0#0#0#1#...#1#..."` (26 counts) | O(k) |

Then `Map<key, List<word>>` collects each group.

## Walkthrough
```text
words: eat  tea  tan  ate  nat  bat
key:   aet  aet  ant  aet  ant  abt

map:  "aet" → [eat, tea, ate]
      "ant" → [tan, nat]
      "abt" → [bat]
```

## Complexity
Sorted key: O(n · k log k) time. Count key: O(n · k). Space O(n · k) for the groups.

## Code
[Java](Solution.java) (count signature) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 49`

## Takeaways
* "Group things that are equivalent" → find a canonical form and hash it.
* Java arrays can't be map keys (identity hash), so turn the count array into a `String`. Python can use a `tuple` directly.
