# 875. Koko Eating Bananas · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/koko-eating-bananas/) · Topic: [Binary Search](../../README.md) · ▶ [Visualizer (lower bound)](https://kirothanh.github.io/dsa-practice/viz.html?id=binary-search&mode=lower) · ✍️ [practice](../../practice/0875-koko-eating-bananas/)

## Problem in one sentence
Minimum eating speed `k` (bananas/hour, one pile per hour at most) to finish all piles within `h` hours.

## Key insight: binary search on the *answer*
`canFinish(k)` is **monotonic**: if speed `k` works, every faster speed works too.
```text
k:          1  2  3  4  5  6 ...  max(piles)
canFinish:  ✗  ✗  ✗  ✓  ✓  ✓ ...  ✓          → find the first ✓
```
Search `k` in `[1, max(piles)]` (at speed `max` each pile takes exactly 1 hour, so it always works when `h >= piles.length`).
Hours for a pile at speed k: `ceil(p / k) = (p + k - 1) / k`.

```text
piles [3,6,7,11], h = 8
k=6 → 1+1+2+2 = 6 ≤ 8 ✓ → hi = 6
k=3 → 1+2+3+4 = 10 ✗   → lo = 4
k=4 → 1+2+2+3 = 8 ✓    → answer 4
```

## Complexity
O(n · log(max pile)) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 875`

## Takeaways
"Minimum X such that it's feasible" + a monotonic feasibility check → binary search on the answer (Ship Packages, Split Array Largest Sum, …).
