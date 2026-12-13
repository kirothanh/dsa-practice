# 141. Linked List Cycle · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/linked-list-cycle/) · Topic: [Linked List](../../README.md) · ▶ [Visualizer: fast & slow pointers](https://kirothanh.github.io/dsa-practice/viz.html?id=fast-slow) · ✍️ [practice](../../practice/0141-linked-list-cycle/)

## Problem in one sentence
Does the linked list contain a cycle? Use O(1) memory.

## Key insight: Floyd's tortoise and hare
`slow` moves 1 step, `fast` moves 2. Without a cycle `fast` reaches `null`. With a cycle both end up circling it, and each step the gap between them
shrinks by exactly 1, so `fast` **cannot jump over** `slow`: they meet.

```text
3 → 2 → 0 → -4
    ↑________|
step  slow  fast
0     3     3
1     2     0
2     0     2
3     -4    -4   ← meet → cycle
```
A `HashSet` of visited nodes also works, but uses O(n) memory.

## Complexity
O(n) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 141`

## Takeaways
Fast/slow pointers also find the middle of a list (876), the cycle start (142: after meeting, restart one pointer from head, move both by 1), and the duplicate in Find the Duplicate Number (287).
