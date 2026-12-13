# 76. Minimum Window Substring · 🔴 Hard · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/minimum-window-substring/) · Topic: [Sliding Window](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=min-window) · ✍️ [practice](../../practice/0076-minimum-window-substring/)

## Problem in one sentence
Shortest substring of `s` containing every character of `t` (with multiplicity), or `""`.

## Key insight: expand until valid, shrink while valid
* `need[c]` = how many of `c` the window must contain. `required` = number of distinct chars in `t`.
* `have` = number of distinct chars whose count in the window already meets `need`. Validity check becomes `have == required`, O(1).
* Expand `r`. Whenever the window is valid, record it and shrink `l` until it becomes invalid.

```text
s = ADOBECODEBANC, t = ABC
[ADOBEC]          valid (len 6) → shrink: dropping A breaks it
 DOBEC[ODEBA]     ... expand until A comes back: "DOBECODEBA" valid → shrink → "CODEBA" (6)
         ...[BANC] → valid, length 4 ✔
```

## Complexity
O(|s| + |t|) time: each index enters and leaves the window once. O(alphabet) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 76`

## Takeaways
The "minimum window" template: the outer loop expands, an inner `while (valid)` records + shrinks. Track validity with a counter, not by comparing maps.
