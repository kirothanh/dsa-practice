# Hints: Stack

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="20"></a>
### 20. Valid Parentheses  🟢 ⭐

[LeetCode](https://leetcode.com/problems/valid-parentheses/) · [reference solution](solved/0020-valid-parentheses/)

<details><summary>1 · Pattern</summary>

Stack of open brackets.

</details>

<details><summary>2 · Key idea</summary>

Every closing bracket must match the most recent unmatched opening bracket.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for c: if open push; else if stack empty or top != pair(c) return false; else pop; return stack empty
```

</details>

<a id="155"></a>
### 155. Min Stack  🟡 ⭐

[LeetCode](https://leetcode.com/problems/min-stack/)

<details><summary>1 · Pattern</summary>

Second stack (or pairs) storing the min at each height.

</details>

<details><summary>2 · Key idea</summary>

When you push x, also push min(x, currentMin); popping removes both.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
push(x): st.push(x); mins.push(min(x, mins.top or x)); getMin: mins.top
```

</details>

<a id="150"></a>
### 150. Evaluate Reverse Polish Notation  🟡 ⭐

[LeetCode](https://leetcode.com/problems/evaluate-reverse-polish-notation/)

<details><summary>1 · Pattern</summary>

Operand stack.

</details>

<details><summary>2 · Key idea</summary>

Numbers are pushed; an operator pops two (b first, then a) and pushes a op b.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for tok: if op: b=pop; a=pop; push(a op b) (division truncates toward 0) else push(int(tok))
```

</details>

<a id="22"></a>
### 22. Generate Parentheses  🟡 ⭐

[LeetCode](https://leetcode.com/problems/generate-parentheses/)

<details><summary>1 · Pattern</summary>

Backtracking with counts of open/close used.

</details>

<details><summary>2 · Key idea</summary>

You may add '(' while open < n, and ')' while close < open.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
bt(s, open, close): if len==2n add; if open<n bt(s+'(',open+1,close); if close<open bt(s+')',open,close+1)
```

</details>

<a id="739"></a>
### 739. Daily Temperatures  🟡 ⭐

[LeetCode](https://leetcode.com/problems/daily-temperatures/) · [reference solution](solved/0739-daily-temperatures/)

<details><summary>1 · Pattern</summary>

Monotonic decreasing stack of indices.

</details>

<details><summary>2 · Key idea</summary>

Each day waits on the stack until a warmer day arrives; that day resolves everyone colder on top.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: while st and t[st.top]<t[i]: j=pop; ans[j]=i-j; push i
```

</details>

<a id="853"></a>
### 853. Car Fleet  🟡 ⭐

[LeetCode](https://leetcode.com/problems/car-fleet/)

<details><summary>1 · Pattern</summary>

Sort by position descending, compare arrival times with a stack.

</details>

<details><summary>2 · Key idea</summary>

A car that would arrive no later than the fleet ahead of it joins that fleet.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort by pos desc; for car: time=(target-pos)/speed; if stack empty or time > stack.top: push time; return stack size
```

</details>

<a id="84"></a>
### 84. Largest Rectangle in Histogram  🔴 ⭐

[LeetCode](https://leetcode.com/problems/largest-rectangle-in-histogram/) · [reference solution](solved/0084-largest-rectangle-in-histogram/)

<details><summary>1 · Pattern</summary>

Monotonic increasing stack; pop = this bar's rectangle is finished.

</details>

<details><summary>2 · Key idea</summary>

When a shorter bar arrives, the bar on top can't extend right anymore; its width runs from the new stack top+1 to i-1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i in 0..n (h[n]=0): while st and h[st.top]>=h[i]: hgt=h[pop]; left=st.top+1 or 0; best=max(best,hgt*(i-left)); push i
```

</details>

<a id="682"></a>
### 682. Baseball Game  🟢 🎁

[LeetCode](https://leetcode.com/problems/baseball-game/)

<details><summary>1 · Pattern</summary>

Plain stack simulation.

</details>

<details><summary>2 · Key idea</summary>

'+' looks at top two, 'D' doubles top, 'C' pops.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for op: switch: '+': push(st[-1]+st[-2]); 'D': push(2*top); 'C': pop; else push(int)
```

</details>

<a id="225"></a>
### 225. Implement Stack using Queues  🟢 🎁

[LeetCode](https://leetcode.com/problems/implement-stack-using-queues/)

<details><summary>1 · Pattern</summary>

One queue, rotate after push.

</details>

<details><summary>2 · Key idea</summary>

After pushing x, move every older element behind it so x is at the front.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
push(x): q.add(x); repeat size-1 times: q.add(q.poll())
```

</details>

<a id="232"></a>
### 232. Implement Queue using Stacks  🟢 ➕

[LeetCode](https://leetcode.com/problems/implement-queue-using-stacks/)

<details><summary>1 · Pattern</summary>

Two stacks: in and out.

</details>

<details><summary>2 · Key idea</summary>

Pop from 'out'; only when it is empty, pour all of 'in' into it (reverses order). Amortised O(1).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
push: in.push; pop/peek: if out empty: while in: out.push(in.pop); return out.pop/top
```

</details>

<a id="496"></a>
### 496. Next Greater Element I  🟢 ➕

[LeetCode](https://leetcode.com/problems/next-greater-element-i/)

<details><summary>1 · Pattern</summary>

Monotonic stack over nums2 + map.

</details>

<details><summary>2 · Key idea</summary>

Compute next greater for every value of nums2 once, store in a map, answer nums1 by lookup.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for x in nums2: while st and st.top<x: nge[pop]=x; push x; ans = nums1.map(v -> nge.get(v,-1))
```

</details>

<a id="71"></a>
### 71. Simplify Path  🟡 🎁

[LeetCode](https://leetcode.com/problems/simplify-path/)

<details><summary>1 · Pattern</summary>

Stack of directory names.

</details>

<details><summary>2 · Key idea</summary>

Split by '/'. '..' pops, '.' and '' are ignored, anything else is pushed.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for part in split('/'): if part=='..': pop if any; elif part not in ('','.'): push; return '/' + join(stack,'/')
```

</details>

<a id="394"></a>
### 394. Decode String  🟡 ➕

[LeetCode](https://leetcode.com/problems/decode-string/)

<details><summary>1 · Pattern</summary>

Stack of (previous string, repeat count).

</details>

<details><summary>2 · Key idea</summary>

On '[' save the current state and start fresh; on ']' pop and expand.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for c: digit: k=k*10+d; '[': push(cur,k); cur='';k=0; ']': (prev,m)=pop; cur=prev+cur*m; letter: cur+=c
```

</details>

<a id="735"></a>
### 735. Asteroid Collision  🟡 ➕

[LeetCode](https://leetcode.com/problems/asteroid-collision/)

<details><summary>1 · Pattern</summary>

Stack of surviving asteroids.

</details>

<details><summary>2 · Key idea</summary>

A collision only happens when the top moves right (>0) and the new one moves left (<0).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for a: alive=true; while alive and a<0 and st and st.top>0: if st.top<-a pop; elif st.top==-a pop, alive=false; else alive=false; if alive push a
```

</details>

<a id="901"></a>
### 901. Online Stock Span  🟡 🎁

[LeetCode](https://leetcode.com/problems/online-stock-span/)

<details><summary>1 · Pattern</summary>

Monotonic decreasing stack of (price, span).

</details>

<details><summary>2 · Key idea</summary>

Merge the spans of all previous prices <= today into today's span.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
next(p): span=1; while st and st.top.price<=p: span+=pop().span; push(p,span); return span
```

</details>

<a id="402"></a>
### 402. Remove K Digits  🟡 🎁

[LeetCode](https://leetcode.com/problems/remove-k-digits/)

<details><summary>1 · Pattern</summary>

Monotonic increasing stack (greedy).

</details>

<details><summary>2 · Key idea</summary>

A digit followed by a smaller digit should be removed: it makes the number smaller in a more significant place.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for d: while k and st and st.top>d: pop; k--; push d; pop k more from end; strip leading zeros; '0' if empty
```

</details>

<a id="503"></a>
### 503. Next Greater Element II  🟡 🎁

[LeetCode](https://leetcode.com/problems/next-greater-element-ii/)

<details><summary>1 · Pattern</summary>

Monotonic stack + iterate twice (circular).

</details>

<details><summary>2 · Key idea</summary>

Loop i from 0 to 2n-1 using i % n so elements can see values that wrap around.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
ans=-1s; for i in 0..2n-1: x=a[i%n]; while st and a[st.top]<x: ans[pop]=x; if i<n push i
```

</details>

<a id="85"></a>
### 85. Maximal Rectangle  🔴 🎁

[LeetCode](https://leetcode.com/problems/maximal-rectangle/)

<details><summary>1 · Pattern</summary>

Turn each row into a histogram, reuse Largest Rectangle in Histogram.

</details>

<details><summary>2 · Key idea</summary>

heights[c] = number of consecutive '1's ending at this row in column c.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for row: heights[c] = row[c]=='1' ? heights[c]+1 : 0; best=max(best, largestRectangle(heights))
```

</details>
