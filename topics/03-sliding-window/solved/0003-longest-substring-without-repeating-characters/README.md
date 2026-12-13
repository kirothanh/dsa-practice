# 3. Longest Substring Without Repeating Characters · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/) · Topic: [Sliding Window](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=sliding-window) · ✍️ [practice](../../practice/0003-longest-substring-without-repeating-characters/)

## Problem in one sentence
Length of the longest substring of `s` with all distinct characters.

## Key insight: a window that is always valid
Grow the window on the right. If the new char is already inside, shrink from the left until it isn't. The window `s[l..r]` never contains a duplicate,
so after each step `r - l + 1` is a candidate answer.

```text
s = a b c a b c b b
    l   r            "abc"  → best 3
      l   r          add 'a' (dup) → drop 'a' → "bca"
        l   r        add 'b' (dup) → drop 'b' → "cab"
            ...      best stays 3
```

### Optimisation: jump `l` directly
Store the **last index** of each char. When `s[r]` was last seen at `j >= l`, set `l = j + 1` in one step (the Java/JS/Python solutions here do this).

## Complexity
O(n) time: each index enters/leaves once (or `l` jumps). O(min(n, alphabet)) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 3`
