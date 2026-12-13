# 4 · Stack

[Roadmap](../../README.md) · ← [Sliding Window](../03-sliding-window/README.md) · next → [Binary Search](../05-binary-search/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Matching brackets with a stack](https://kirothanh.github.io/dsa-practice/viz.html?id=valid-parentheses) · ▶ [Monotonic stack: Daily Temperatures](https://kirothanh.github.io/dsa-practice/viz.html?id=monotonic-stack)

**Big idea:** a stack is **Last-In-First-Out**. Use it whenever the item you must deal with next is the **most recent unfinished one**:
matching brackets, undo, nested structures, evaluating expressions, and (with the *monotonic* trick) "next greater element" problems in O(n).

---

## 1. The structure

```text
push(1) push(2) push(3)        pop() → 3        peek() → 2
                ┌───┐
        ┌───┐   │ 3 │ ← top                 ┌───┐
┌───┐   │ 2 │   │ 2 │          ┌───┐        │ 2 │ ← top
│ 1 │   │ 1 │   │ 1 │          │ 2 │        │ 1 │
└───┘   └───┘   └───┘          │ 1 │        └───┘
```
`push`, `pop`, `peek`, `isEmpty` are all **O(1)**.

## 2. Pattern A · Matching / nesting
The most recently opened thing must be closed first → push openers, pop on closers. ▶ [visualize](https://kirothanh.github.io/dsa-practice/viz.html?id=valid-parentheses)

```text
s = "{[()]}"
 {      stack: {
 [      stack: { [
 (      stack: { [ (
 )      top '(' matches → pop    stack: { [
 ]      top '[' matches → pop    stack: {
 }      top '{' matches → pop    stack: (empty) → valid ✔
```

```java
Deque<Character> st = new ArrayDeque<>();
for (char c : s.toCharArray()) {
    if (c == '(' || c == '[' || c == '{') st.push(c);
    else {
        if (st.isEmpty()) return false;
        char open = st.pop();
        if ((c == ')' && open != '(') || (c == ']' && open != '[') || (c == '}' && open != '{')) return false;
    }
}
return st.isEmpty();
```

Same idea: **Decode String** (`3[a2[c]]`: push the current string + repeat count on `[`, pop and expand on `]`),
**Simplify Path** (`..` pops a directory), **Evaluate RPN** (operands wait on the stack until an operator consumes them).

## 3. Pattern B · Augmented stack (Min Stack)
Store extra info **per level**: next to each value, the minimum of everything at or below it. Popping restores the previous min automatically.

```text
push 5 → (5, min 5)
push 3 → (3, min 3)
push 7 → (7, min 3)      getMin() = top.min = 3 in O(1)
pop    → back to (3, min 3)
```

## 4. Pattern C · Monotonic stack (the important one)

**Question shape:** "for each element, find the next (or previous) element that is greater (or smaller)".
Brute force is O(n²). Keep a stack of indices **still waiting for their answer**, maintained in monotonic order.

```text
Daily Temperatures  t = [73, 74, 75, 71, 69, 72, 76, 73]

i=0 73  stack [73]
i=1 74  74 > 73 → pop 73: answer[0] = 1      stack [74]
i=2 75  pop 74: answer[1] = 1                stack [75]
i=3 71                                       stack [75, 71]
i=4 69                                       stack [75, 71, 69]      ← decreasing
i=5 72  pop 69: ans[4]=1, pop 71: ans[3]=2   stack [75, 72]
i=6 76  pop 72: ans[5]=1, pop 75: ans[2]=4   stack [76]
```
Each index is pushed once and popped once → **O(n)**. ▶ [visualize](https://kirothanh.github.io/dsa-practice/viz.html?id=monotonic-stack)

```java
int[] ans = new int[n];
Deque<Integer> st = new ArrayDeque<>();          // indices, temperatures decreasing
for (int i = 0; i < n; i++) {
    while (!st.isEmpty() && t[st.peek()] < t[i]) {
        int j = st.pop();
        ans[j] = i - j;                          // i is j's "next warmer day"
    }
    st.push(i);
}
```
<details><summary>JavaScript / Python</summary>

```js
const ans = new Array(n).fill(0), st = [];
for (let i = 0; i < n; i++) {
  while (st.length && t[st[st.length - 1]] < t[i]) { const j = st.pop(); ans[j] = i - j; }
  st.push(i);
}
```
```python
ans, st = [0] * n, []
for i, x in enumerate(t):
    while st and t[st[-1]] < x:
        j = st.pop(); ans[j] = i - j
    st.append(i)
```
</details>

| Want | Stack order (bottom → top) | Pop while |
|---|---|---|
| next **greater** | decreasing | `a[top] < a[i]` |
| next **smaller** | increasing | `a[top] > a[i]` |
| previous greater/smaller | same stacks: the answer is the element **left on top** after popping | |

### Largest Rectangle in Histogram
For each bar, the widest rectangle of its height extends until the first **smaller** bar on each side.
Use an increasing stack: when a smaller bar arrives at `i`, the popped bar's rectangle is finished. Its right boundary is `i`, and its
left boundary is the new stack top. Append a sentinel height `0` at the end to flush the stack.

```text
            ██
         ▓▓ ▓▓
         ▓▓ ▓▓
         ▓▓ ▓▓    ██
   ██    ▓▓ ▓▓ ██ ██
   ██ ██ ▓▓ ▓▓ ██ ██
   ── ── ── ── ── ──
    2  1  5  6  2  3      ▓▓ = best rectangle: height 5 × width 2 = 10
    0  1  2  3  4  5

at i=4 (h=2): pop 6 → width 1 → area 6
              pop 5 → width from index 2 to 3 = 2 → area 10 ✔
```

## 5. Stack ↔ recursion
Recursion uses the **call stack**. Any recursive DFS can be rewritten with an explicit stack (useful when depth could overflow),
and conversely "nested" problems (decode string, parentheses generation) are often clearest as recursion.

## 6. How to recognize it
* Brackets, nesting, "most recent", undo/back, path simplification → plain stack.
* "Next greater / smaller", "how many days until", "span", "visible", "histogram", "remove digits to make smallest" → **monotonic stack**.
* Operators and operands → expression evaluation with a stack.

## 7. Pitfalls
* Java: **don't use `Stack`** (legacy, synchronized); use `ArrayDeque` with `push/pop/peek`. `ArrayDeque` doesn't allow `null`.
* Check `isEmpty()` before `pop()`/`peek()`.
* Monotonic stack: store **indices**, not values, when you need distances or widths.
* RPN: pop `b` first, then `a`, and compute `a - b`, `a / b` (order matters). Java/JS division of negatives: truncate toward zero (`Math.trunc` in JS, `int(a / b)` in Python).

## 8. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| create | `Deque<Integer> st = new ArrayDeque<>();` | `const st = [];` | `st = []` |
| push / pop | `st.push(x)` / `st.pop()` | `st.push(x)` / `st.pop()` | `st.append(x)` / `st.pop()` |
| peek | `st.peek()` | `st[st.length - 1]` (or `st.at(-1)`) | `st[-1]` |
| empty? | `st.isEmpty()` | `st.length === 0` | `not st` |
| string builder | `StringBuilder sb; sb.append(x); sb.toString()` | `parts.push(x); parts.join("")` | `parts.append(x); "".join(parts)` |
| repeat string | `"ab".repeat(3)` | `"ab".repeat(3)` | `"ab" * 3` |
| integer division toward 0 | `a / b` | `Math.trunc(a / b)` | `int(a / b)` |

## 9. Study order
**Valid Parentheses** → Min Stack → Evaluate RPN → Decode String → **Daily Temperatures** → Next Greater Element I → Car Fleet → Asteroid Collision → **Largest Rectangle in Histogram**.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 20 | [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | 🟢 Easy | ⭐ | [💡](HINTS.md#20) | [stub](practice/0020-valid-parentheses/) | [✅ Java · JS · Python](solved/0020-valid-parentheses/) |
| 155 | [Min Stack](https://leetcode.com/problems/min-stack/) | 🟡 Medium | ⭐ | [💡](HINTS.md#155) | [stub](practice/0155-min-stack/) |  |
| 150 | [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | 🟡 Medium | ⭐ | [💡](HINTS.md#150) | [stub](practice/0150-evaluate-reverse-polish-notation/) |  |
| 22 | [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/) | 🟡 Medium | ⭐ | [💡](HINTS.md#22) | [stub](practice/0022-generate-parentheses/) |  |
| 739 | [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) | 🟡 Medium | ⭐ | [💡](HINTS.md#739) | [stub](practice/0739-daily-temperatures/) | [✅ Java · JS · Python](solved/0739-daily-temperatures/) |
| 853 | [Car Fleet](https://leetcode.com/problems/car-fleet/) | 🟡 Medium | ⭐ | [💡](HINTS.md#853) | [stub](practice/0853-car-fleet/) |  |
| 84 | [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) | 🔴 Hard | ⭐ | [💡](HINTS.md#84) | [stub](practice/0084-largest-rectangle-in-histogram/) | [✅ Java · JS · Python](solved/0084-largest-rectangle-in-histogram/) |
| 682 | [Baseball Game](https://leetcode.com/problems/baseball-game/) | 🟢 Easy | 🎁 | [💡](HINTS.md#682) | [stub](practice/0682-baseball-game/) |  |
| 225 | [Implement Stack using Queues](https://leetcode.com/problems/implement-stack-using-queues/) | 🟢 Easy | 🎁 | [💡](HINTS.md#225) | [stub](practice/0225-implement-stack-using-queues/) |  |
| 232 | [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) | 🟢 Easy | ➕ | [💡](HINTS.md#232) | [stub](practice/0232-implement-queue-using-stacks/) |  |
| 496 | [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) | 🟢 Easy | ➕ | [💡](HINTS.md#496) | [stub](practice/0496-next-greater-element-i/) |  |
| 71 | [Simplify Path](https://leetcode.com/problems/simplify-path/) | 🟡 Medium | 🎁 | [💡](HINTS.md#71) | [stub](practice/0071-simplify-path/) |  |
| 394 | [Decode String](https://leetcode.com/problems/decode-string/) | 🟡 Medium | ➕ | [💡](HINTS.md#394) | [stub](practice/0394-decode-string/) |  |
| 735 | [Asteroid Collision](https://leetcode.com/problems/asteroid-collision/) | 🟡 Medium | ➕ | [💡](HINTS.md#735) | [stub](practice/0735-asteroid-collision/) |  |
| 901 | [Online Stock Span](https://leetcode.com/problems/online-stock-span/) | 🟡 Medium | 🎁 | [💡](HINTS.md#901) | [stub](practice/0901-online-stock-span/) |  |
| 402 | [Remove K Digits](https://leetcode.com/problems/remove-k-digits/) | 🟡 Medium | 🎁 | [💡](HINTS.md#402) | [stub](practice/0402-remove-k-digits/) |  |
| 503 | [Next Greater Element II](https://leetcode.com/problems/next-greater-element-ii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#503) | [stub](practice/0503-next-greater-element-ii/) |  |
| 85 | [Maximal Rectangle](https://leetcode.com/problems/maximal-rectangle/) | 🔴 Hard | 🎁 | [💡](HINTS.md#85) | [stub](practice/0085-maximal-rectangle/) |  |

**18 problems**: ⭐ NeetCode 150 (7) · ➕ core extra (4) · 🎁 bonus (7). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
