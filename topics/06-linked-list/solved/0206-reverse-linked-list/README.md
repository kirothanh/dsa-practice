# 206. Reverse Linked List · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/reverse-linked-list/) · Topic: [Linked List](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=reverse-list) · ✍️ [practice](../../practice/0206-reverse-linked-list/)

## Problem in one sentence
Reverse a singly linked list and return the new head.

## Key insight: three pointers, flip one arrow per step
```text
prev   cur    next
null   1 → 2 → 3 → null

step: next = cur.next; cur.next = prev; prev = cur; cur = next

null ← 1    2 → 3 → null        prev=1, cur=2
null ← 1 ← 2    3 → null        prev=2, cur=3
null ← 1 ← 2 ← 3                prev=3, cur=null → return prev
```
Save `next` **before** overwriting `cur.next`, otherwise the rest of the list is lost.

### Recursive version
`reverse(head)`: reverse the rest, then make `head.next.next = head` and `head.next = null`. O(n) stack space.

## Complexity
Iterative: O(n) time, O(1) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 206`
