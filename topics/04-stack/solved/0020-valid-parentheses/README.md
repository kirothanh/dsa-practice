# 20. Valid Parentheses · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/valid-parentheses/) · Topic: [Stack](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=valid-parentheses) · ✍️ [practice](../../practice/0020-valid-parentheses/)

## Problem in one sentence
Is a string of `()[]{}` correctly nested and closed?

## Key insight: the most recent unmatched opener must close first (LIFO)
Push openers. On a closer, the stack top must be its matching opener: pop it; otherwise invalid. At the end the stack must be empty.

```text
s = "{[()]}"
char  stack        action
{     {            push
[     { [          push
(     { [ (        push
)     { [          top '(' matches → pop
]     {            pop
}     (empty)      pop → valid ✔

"(]"  → ']' but top is '(' → invalid      "((" → stack not empty → invalid
```
Trick: push the **expected closer** instead of the opener, then a closer just has to equal `pop()`.

## Complexity
O(n) time, O(n) space.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run: `./run.sh test 20`
