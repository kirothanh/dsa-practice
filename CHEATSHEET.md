# Java · JavaScript · Python cheat sheet for LeetCode

Java is the main language; JavaScript and Python are used on review days. Every row is the **same operation** in the three languages.
Each topic's README also has a smaller "Toolkit in 3 languages" table focused on that topic.

- [1. Basics](#1-basics) · [2. Strings](#2-strings) · [3. Arrays / lists](#3-arrays--lists) · [4. Hash map & set](#4-hash-map--set)
- [5. Stack, queue, deque](#5-stack-queue-deque) · [6. Heap / priority queue](#6-heap--priority-queue) · [7. Sorting](#7-sorting)
- [8. Sorted map / ordered set](#8-sorted-map--ordered-set) · [9. Math & numbers](#9-math--numbers) · [10. Classes & recursion](#10-classes--recursion)
- [11. Language traps](#11-language-traps)

---

## 1. Basics

| | Java | JavaScript | Python |
|---|---|---|---|
| variable | `int x = 5; var list = new ArrayList<Integer>();` | `let x = 5; const arr = [];` | `x = 5` |
| for loop | `for (int i = 0; i < n; i++)` | `for (let i = 0; i < n; i++)` | `for i in range(n):` |
| reverse loop | `for (int i = n - 1; i >= 0; i--)` | `for (let i = n - 1; i >= 0; i--)` | `for i in range(n - 1, -1, -1):` |
| for-each | `for (int x : arr)` | `for (const x of arr)` | `for x in arr:` |
| with index | (classic for) | `arr.forEach((x, i) => ...)` / `for (const [i, x] of arr.entries())` | `for i, x in enumerate(arr):` |
| ternary | `c ? a : b` | `c ? a : b` | `a if c else b` |
| null / none | `null` | `null` / `undefined` | `None` |
| equality | `==` primitives, `.equals()` objects | `===` | `==` value, `is` identity |
| logical | `&& \|\| !` | `&& \|\| !` | `and or not` |
| integer division | `a / b` (truncates) | `Math.trunc(a / b)` | `a // b` (floors!) |
| print | `System.out.println(x)` | `console.log(x)` | `print(x)` |

## 2. Strings

| | Java | JavaScript | Python |
|---|---|---|---|
| length | `s.length()` | `s.length` | `len(s)` |
| char at i | `s.charAt(i)` | `s[i]` | `s[i]` |
| char code | `s.charAt(i) - 'a'` | `s.charCodeAt(i) - 97` | `ord(s[i]) - 97` |
| code → char | `(char) ('a' + k)` | `String.fromCharCode(97 + k)` | `chr(97 + k)` |
| substring [l, r) | `s.substring(l, r)` | `s.slice(l, r)` | `s[l:r]` |
| to char array | `s.toCharArray()` | `[...s]` | `list(s)` |
| char array → string | `new String(arr)` / `String.valueOf(arr)` | `arr.join("")` | `"".join(arr)` |
| build a string | `StringBuilder sb = new StringBuilder(); sb.append(c); sb.toString()` | `parts.push(c); parts.join("")` | `parts.append(c); "".join(parts)` |
| reverse | `new StringBuilder(s).reverse().toString()` | `[...s].reverse().join("")` | `s[::-1]` |
| split | `s.split(" ")` (regex!) / `s.trim().split("\\s+")` | `s.split(" ")` / `s.trim().split(/\s+/)` | `s.split()` (any whitespace) |
| join | `String.join(",", list)` | `arr.join(",")` | `",".join(lst)` |
| contains / index | `s.contains(t)`, `s.indexOf(t)` | `s.includes(t)`, `s.indexOf(t)` | `t in s`, `s.find(t)` |
| starts with | `s.startsWith(p)` | `s.startsWith(p)` | `s.startswith(p)` |
| case | `Character.toLowerCase(c)`, `s.toLowerCase()` | `c.toLowerCase()` | `c.lower()` |
| is digit / letter | `Character.isDigit(c)`, `Character.isLetterOrDigit(c)` | `/\d/.test(c)`, `/[a-z0-9]/i.test(c)` | `c.isdigit()`, `c.isalnum()` |
| number ↔ string | `Integer.parseInt(s)`, `String.valueOf(x)` | `Number(s)` / `parseInt(s, 10)`, `String(x)` | `int(s)`, `str(x)` |
| repeat | `"ab".repeat(3)` | `"ab".repeat(3)` | `"ab" * 3` |
| compare | `a.compareTo(b)`, `a.equals(b)` | `a < b`, `a === b`, `a.localeCompare(b)` | `a < b`, `a == b` |

## 3. Arrays / lists

| | Java | JavaScript | Python |
|---|---|---|---|
| fixed array | `int[] a = new int[n];` (zeros) | `const a = new Array(n).fill(0);` | `a = [0] * n` |
| literal | `int[] a = {1, 2, 3};` | `const a = [1, 2, 3];` | `a = [1, 2, 3]` |
| 2-D | `int[][] g = new int[m][n];` | `Array.from({length: m}, () => new Array(n).fill(0))` | `[[0] * n for _ in range(m)]` |
| fill | `Arrays.fill(a, -1)` | `a.fill(-1)` | `a = [-1] * n` |
| dynamic list | `List<Integer> l = new ArrayList<>();` | `const l = [];` | `l = []` |
| add / remove last | `l.add(x)`, `l.remove(l.size() - 1)` | `l.push(x)`, `l.pop()` | `l.append(x)`, `l.pop()` |
| size | `a.length` / `l.size()` | `a.length` | `len(a)` |
| get / set | `a[i]`, `l.get(i)`, `l.set(i, x)` | `a[i]` | `a[i]` |
| last element | `l.get(l.size() - 1)` | `a[a.length - 1]` / `a.at(-1)` | `a[-1]` |
| copy | `a.clone()`, `new ArrayList<>(l)`, `Arrays.copyOfRange(a, l, r)` | `[...a]`, `a.slice(l, r)` | `a[:]`, `a[l:r]` |
| contains | `l.contains(x)` (O(n)) | `a.includes(x)` | `x in a` |
| reverse | `Collections.reverse(l)` | `a.reverse()` | `a.reverse()` |
| sum / max | `Arrays.stream(a).sum()`, `.max().getAsInt()` | `a.reduce((s, x) => s + x, 0)`, `Math.max(...a)` | `sum(a)`, `max(a)` |
| list → int[] | `l.stream().mapToInt(i -> i).toArray()` | (already an array) | (already a list) |
| fixed small list | `List.of(1, 2)`, `Arrays.asList(1, 2)` | `[1, 2]` | `[1, 2]` |
| print | `Arrays.toString(a)`, `Arrays.deepToString(g)` | `console.log(a)` | `print(a)` |

## 4. Hash map & set

| | Java | JavaScript | Python |
|---|---|---|---|
| map | `Map<String, Integer> m = new HashMap<>();` | `const m = new Map();` | `m = {}` |
| put / get | `m.put(k, v)`, `m.get(k)` (null if absent) | `m.set(k, v)`, `m.get(k)` (undefined) | `m[k] = v`, `m[k]` (KeyError) |
| get or default | `m.getOrDefault(k, 0)` | `m.get(k) ?? 0` | `m.get(k, 0)` |
| count | `m.merge(k, 1, Integer::sum)` | `m.set(k, (m.get(k) ?? 0) + 1)` | `cnt = Counter(s)` / `d[k] = d.get(k, 0) + 1` |
| list per key | `m.computeIfAbsent(k, x -> new ArrayList<>()).add(v)` | `(m.get(k) ?? m.set(k, []).get(k)).push(v)` | `g = defaultdict(list); g[k].append(v)` |
| has key | `m.containsKey(k)` | `m.has(k)` | `k in m` |
| remove | `m.remove(k)` | `m.delete(k)` | `del m[k]` / `m.pop(k, None)` |
| iterate | `for (Map.Entry<K,V> e : m.entrySet())` | `for (const [k, v] of m)` | `for k, v in m.items():` |
| keys / values | `m.keySet()`, `m.values()` | `[...m.keys()]`, `[...m.values()]` | `m.keys()`, `m.values()` |
| size | `m.size()` | `m.size` | `len(m)` |
| set | `Set<Integer> s = new HashSet<>(); s.add(x); s.contains(x); s.remove(x)` | `const s = new Set(); s.add(x); s.has(x); s.delete(x)` | `s = set(); s.add(x); x in s; s.discard(x)` |
| array as key | `List.of(a, b)` or `a + "," + b` | `` `${a},${b}` `` | `(a, b)` tuple |

## 5. Stack, queue, deque

| | Java | JavaScript | Python |
|---|---|---|---|
| stack | `Deque<Integer> st = new ArrayDeque<>(); st.push(x); st.pop(); st.peek()` | `st.push(x); st.pop(); st[st.length - 1]` | `st.append(x); st.pop(); st[-1]` |
| queue | `Queue<Integer> q = new ArrayDeque<>(); q.offer(x); q.poll(); q.peek()` | array + head index (`shift()` is O(n)) | `q = deque(); q.append(x); q.popleft(); q[0]` |
| deque | `offerFirst/offerLast/pollFirst/pollLast/peekFirst/peekLast` | `Deque` class below, or array + two indices | `appendleft/append/popleft/pop/q[0]/q[-1]` |
| empty? | `isEmpty()` | `length === 0` | `not q` |

```js
// JS queue without O(n) shift
const q = [start]; let head = 0;
while (head < q.length) { const u = q[head++]; /* ... q.push(v) ... */ }
```

## 6. Heap / priority queue

| | Java | JavaScript | Python |
|---|---|---|---|
| min-heap | `PriorityQueue<Integer> pq = new PriorityQueue<>();` | `new MinHeap()` (below) | `import heapq; h = []` |
| max-heap | `new PriorityQueue<>(Collections.reverseOrder())` | `new MinHeap((a, b) => b - a)` | push `-x` |
| custom | `new PriorityQueue<int[]>((a, b) -> Integer.compare(a[0], b[0]))` | `new MinHeap((a, b) => a[0] - b[0])` | push tuples `(key, tiebreak, item)` |
| push / pop / peek | `offer(x)`, `poll()`, `peek()` | `push(x)`, `pop()`, `peek()` | `heappush(h, x)`, `heappop(h)`, `h[0]` |
| heapify | `new PriorityQueue<>(list)` | push each | `heapq.heapify(lst)` |

JavaScript has **no built-in heap**. Copy this into your solution when needed:

```js
class MinHeap {
  constructor(cmp = (a, b) => a - b) { this.a = []; this.cmp = cmp; }
  size() { return this.a.length; }
  peek() { return this.a[0]; }
  push(x) {
    const a = this.a; a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(a[i], a[p]) >= 0) break;
      [a[i], a[p]] = [a[p], a[i]]; i = p;
    }
  }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < a.length && this.cmp(a[l], a[m]) < 0) m = l;
        if (r < a.length && this.cmp(a[r], a[m]) < 0) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]]; i = m;
      }
    }
    return top;
  }
}
```
(LeetCode's JS environment also ships `@datastructures-js/priority-queue`: `new MinPriorityQueue()`, `enqueue`, `dequeue`, but the API changed between versions, so knowing the 30-line class above is safer.)

## 7. Sorting

| | Java | JavaScript | Python |
|---|---|---|---|
| ints ascending | `Arrays.sort(a)` | `a.sort((x, y) => x - y)` ⚠ | `a.sort()` / `sorted(a)` |
| descending | `Integer[]` + `Arrays.sort(b, Collections.reverseOrder())` | `a.sort((x, y) => y - x)` | `a.sort(reverse=True)` |
| by key | `Arrays.sort(iv, (p, q) -> Integer.compare(p[0], q[0]))` | `iv.sort((p, q) => p[0] - q[0])` | `iv.sort(key=lambda p: p[0])` |
| multi-key | `Comparator.comparingInt((int[] p) -> p[0]).thenComparingInt(p -> p[1])` | `(p, q) => p[0] - q[0] \|\| p[1] - q[1]` | `key=lambda p: (p[0], p[1])` |
| list | `Collections.sort(l)`, `l.sort(null)` | | `l.sort()` |
| strings | `Arrays.sort(strs)` | `strs.sort()` (fine for strings) | `strs.sort()` |

⚠ JavaScript's default `sort()` converts numbers to **strings**: `[10, 9, 1].sort()` → `[1, 10, 9]`. Always pass a comparator for numbers.

## 8. Sorted map / ordered set

| | Java | JavaScript | Python |
|---|---|---|---|
| sorted map | `TreeMap<Integer,Integer> tm = new TreeMap<>();` | none built in | none built in (`sortedcontainers.SortedList` on LeetCode) |
| floor / ceiling | `tm.floorKey(k)`, `tm.ceilingKey(k)`, `floorEntry`, `ceilingEntry` | binary search on a sorted array | `bisect_left`, `bisect_right` |
| first / last | `tm.firstKey()`, `tm.lastKey()`, `pollFirstEntry()` | `a[0]`, `a[a.length - 1]` | `sl[0]`, `sl[-1]` |
| sorted set | `TreeSet<Integer>` (`floor`, `ceiling`, `first`, `last`) | sorted array | `SortedList` |

## 9. Math & numbers

| | Java | JavaScript | Python |
|---|---|---|---|
| max int | `Integer.MAX_VALUE` (2³¹−1), `Long.MAX_VALUE` | `Number.MAX_SAFE_INTEGER` (2⁵³−1) | unbounded |
| infinity | `Integer.MAX_VALUE` / `Double.POSITIVE_INFINITY` | `Infinity` | `float('inf')` / `math.inf` |
| abs / min / max | `Math.abs`, `Math.min(a, b)`, `Math.max(a, b)` | `Math.abs`, `Math.min(a, b, c)`, `Math.max(...arr)` | `abs`, `min(a, b, c)`, `max(lst)` |
| pow / sqrt | `Math.pow(a, b)` (double), `Math.sqrt(x)` | `a ** b`, `Math.sqrt(x)` | `a ** b`, `math.isqrt(x)` |
| floor / ceil | `Math.floor`, `Math.ceil`, `Math.floorDiv(a, b)` | `Math.floor`, `Math.ceil` | `math.floor`, `math.ceil`, `a // b` |
| modulo | `a % b` (sign of a) | `a % b` (sign of a) | `a % b` (sign of b) |
| 64-bit | `long x = (long) a * b;` | `BigInt(a) * BigInt(b)` if > 2⁵³ | automatic |
| random | `new Random().nextInt(n)` | `Math.floor(Math.random() * n)` | `random.randrange(n)` |
| bit count | `Integer.bitCount(n)` | loop `n &= n - 1` | `bin(n).count('1')` |

## 10. Classes & recursion

```java
// Java
class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }
class TreeNode { int val; TreeNode left, right; TreeNode(int v) { val = v; } }
// mutable counter shared by recursive calls: use a field, or int[] box = {0}
```
```js
// JavaScript
class TreeNode { constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right; } }
function solve(root) {
  let best = 0;                       // closures can modify outer variables
  const dfs = (n) => { if (!n) return 0; /* ... */ best = Math.max(best, 1); return 1; };
  dfs(root); return best;
}
```
```python
# Python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def solve(root):
    best = 0
    def dfs(n):
        nonlocal best                 # needed to ASSIGN to an outer variable
        if not n: return 0
        best = max(best, 1)
        return 1
    dfs(root); return best

import sys; sys.setrecursionlimit(10**6)   # deep recursion
from functools import cache                # @cache memoization
```

## 11. Language traps

| Trap | Java | JavaScript | Python |
|---|---|---|---|
| comparing boxed numbers | `Integer a = 1000, b = 1000; a == b` is **false**: use `.equals` / `intValue()` | fine | fine |
| string compare | `s1 == s2` compares references: use `.equals` | `===` is fine | `==` is fine |
| overflow | silent wrap-around: use `long` | precision loss above 2⁵³ | none |
| default sort of numbers | fine | **lexicographic** unless comparator | fine |
| shared mutable rows | n/a | `new Array(m).fill([])` shares one array | `[[0]*n]*m` shares one row |
| mutable default args | n/a | n/a | `def f(x, memo={})` is shared across calls |
| negative `%` | `-7 % 3 = -1` | `-7 % 3 = -1` | `-7 % 3 = 2` |
| integer division | truncates toward 0 | floating point (`7/2 = 3.5`) | `//` floors (`-7 // 2 = -4`) |
| char arithmetic | `char` is numeric: `'a' + 1 = 98` | strings: `'a' + 1 = 'a1'` | `TypeError`: use `ord` / `chr` |
| `Map.get` missing | `null` (NPE when unboxed to `int`) | `undefined` | `KeyError` |
| stack class | avoid `Stack`, use `ArrayDeque` | array | list |
