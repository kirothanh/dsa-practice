# 55. Jump Game · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/jump-game/) · Topic: [Greedy](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=jump-game) · ✍️ [practice](../../practice/0055-jump-game/)

## Problem in one sentence
`nums[i]` is the max jump length from `i`; can you reach the last index from index 0?

## Key insight: track the farthest reachable index
Every index `<= far` is reachable (you can always jump shorter). Scan left to right:
```text
if i > far: stuck → false
far = max(far, i + nums[i])

nums = [2, 3, 1, 1, 4]     i=0 far=2, i=1 far=4 ≥ 4 → true
nums = [3, 2, 1, 0, 4]     far: 3, 3, 3, 3 → i=4 > far → false (everyone lands on the 0)
```
DP (`canReach[i]` from every j) would be O(n²); the greedy reach is O(n).

### Alternative view: move the goal backwards
`goal = n-1`; for `i` from right to left, if `i + nums[i] >= goal` then `goal = i`. Answer: `goal == 0`.

## Complexity
O(n) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 55`

## Next
Jump Game II (min jumps): BFS over windows `[l, r]` of indices reachable with k jumps. The visualizer shows both (`mode = min`).
