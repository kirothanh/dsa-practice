# 18 · Math & Geometry

[Roadmap](../../README.md) · ← [Bit Manipulation](../17-bit-manipulation/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Rotate Image: transpose + reverse](https://kirothanh.github.io/dsa-practice/viz.html?id=rotate-matrix) · ▶ [Spiral Matrix: shrinking boundaries](https://kirothanh.github.io/dsa-practice/viz.html?id=spiral-matrix)

**Big idea:** no single pattern here. It's a toolbox: **matrix index gymnastics**, **digit manipulation**, **fast exponentiation**, **GCD/primes**
and **integer-only geometry**. The common enemy is off-by-one and overflow, so draw small examples.

---

## 1. Matrix transformations

### Rotate 90° clockwise in place = transpose + reverse each row
```text
 1  2  3        1  4  7        7  4  1
 4  5  6   →    2  5  8   →    8  5  2
 7  8  9        3  6  9        9  6  3
 original      transpose      reverse rows   (r, c) → (c, n-1-r)
```
▶ [Step through every swap](https://kirothanh.github.io/dsa-practice/viz.html?id=rotate-matrix)

```java
for (int r = 0; r < n; r++)
    for (int c = r + 1; c < n; c++) { int t = m[r][c]; m[r][c] = m[c][r]; m[c][r] = t; }
for (int[] row : m)
    for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; }
```
<details><summary>JavaScript / Python</summary>

```js
for (let r = 0; r < n; r++) for (let c = r + 1; c < n; c++) [m[r][c], m[c][r]] = [m[c][r], m[r][c]];
for (const row of m) row.reverse();
```
```python
for r in range(n):
    for c in range(r + 1, n):
        m[r][c], m[c][r] = m[c][r], m[r][c]
for row in m:
    row.reverse()
```
</details>

| Transformation | Recipe |
|---|---|
| rotate 90° clockwise | transpose, reverse each row |
| rotate 90° counter-clockwise | transpose, reverse each column (or reverse rows first, then transpose) |
| rotate 180° | reverse each row, reverse row order |

### Spiral traversal: four shrinking boundaries
```text
top →  1  2  3  4
       5  6  7  8   ← right
      9 10 11 12
left  13 14 15 16
order: 1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10
```
After each side, shrink that boundary; re-check `top <= bottom` and `left <= right` before the bottom and left sides (single row/column leftovers).
▶ [Watch the boundaries shrink](https://kirothanh.github.io/dsa-practice/viz.html?id=spiral-matrix)

### In-place markers
Set Matrix Zeroes in O(1) extra space: use row 0 and column 0 as flag storage, plus one variable for "row 0 itself has a zero".

## 2. Digits

```java
while (x != 0) {
    int d = x % 10;      // last digit (negative for negative x in Java/JS)
    x /= 10;             // drop it
    // ... rev = rev * 10 + d   (check overflow BEFORE this in 32-bit problems)
}
```
* Happy Number: digit-square sums either reach 1 or cycle: cycle detection (set or fast/slow).
* Plus One, Add Binary, Multiply Strings: grade-school arithmetic from the right with a **carry**.
  Multiply Strings: digit `i` × digit `j` lands in positions `i + j` and `i + j + 1` of the result.
* Roman numerals: subtract when a smaller symbol precedes a larger one.

## 3. Fast exponentiation: O(log n)
```text
x^13, 13 = 1101₂ → x^13 = x^8 · x^4 · x^1
square x each step, multiply into the result when the current bit is 1
```
```java
double myPow(double x, int n) {
    long N = n;                      // -2^31 can't be negated as int
    if (N < 0) { x = 1 / x; N = -N; }
    double res = 1;
    while (N > 0) {
        if ((N & 1) == 1) res *= x;
        x *= x;
        N >>= 1;
    }
    return res;
}
```

## 4. Number theory basics
* **GCD** (Euclid): `gcd(a, b) = b == 0 ? a : gcd(b, a % b)`. LCM = `a / gcd(a, b) * b`.
* **Sieve of Eratosthenes** (Count Primes): cross out multiples starting at `i*i`; O(n log log n).
* **Modular arithmetic**: `(a + b) % M`, `(a * b) % M` with `long` in Java; `M = 1_000_000_007`.

## 5. Geometry with integers
* Avoid floating point: compare slopes with **reduced fractions** `(dy/g, dx/g)` with a normalised sign (Max Points on a Line).
* Squared distances: `dx*dx + dy*dy` avoids `sqrt` (K Closest Points).
* Axis-aligned squares (Detect Squares): pick the diagonal corner, the other two corners are determined.

## 6. How to recognize it
* Matrix + "in place", "rotate", "spiral", "diagonal".
* "Without converting to string/integer", digits, Roman numerals, big-number strings.
* `pow`, `sqrt`, primes, gcd, modulo 10⁹+7.
* Points, lines, squares on a grid.

## 7. Pitfalls
* Overflow: Reverse Integer, Pow(x, n) with `n = -2³¹`, products in Multiply Strings. In Java use `long`; in JS beware precision above 2⁵³.
* Negative modulo: Java/JS `-7 % 3 == -1`; Python `-7 % 3 == 2`.
* Integer division: Java truncates toward 0; Python `//` floors (`-7 // 2 == -4`); JS `/` is floating point → `Math.trunc`.
* Spiral: forgetting the boundary re-checks duplicates elements for non-square matrices.

## 8. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| int division toward 0 | `a / b` | `Math.trunc(a / b)` | `int(a / b)` |
| floor division | `Math.floorDiv(a, b)` | `Math.floor(a / b)` | `a // b` |
| power | `Math.pow(x, n)` (double) | `x ** n` | `x ** n`, `pow(x, n, mod)` |
| gcd | write Euclid (or `BigInteger.gcd`) | write Euclid | `math.gcd(a, b)` |
| char ↔ digit | `c - '0'`, `(char)('0' + d)` | `+c`, `String(d)` | `int(c)`, `str(d)` |
| 32-bit limits | `Integer.MAX_VALUE` / `MIN_VALUE` | `2 ** 31 - 1` / `-(2 ** 31)` | `2**31 - 1` / `-2**31` |
| copy matrix | `int[][] c = Arrays.stream(m).map(int[]::clone).toArray(int[][]::new)` | `m.map(r => [...r])` | `[r[:] for r in m]` |

## 9. Study order
Plus One → Palindrome Number → Roman to Integer → Happy Number → **Rotate Image** → **Spiral Matrix** → Spiral Matrix II → Set Matrix Zeroes →
Pow(x, n) → Multiply Strings → Count Primes → Detect Squares → Max Points on a Line.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 48 | [Rotate Image](https://leetcode.com/problems/rotate-image/) | 🟡 Medium | ⭐ | [💡](HINTS.md#48) | [stub](practice/0048-rotate-image/) | [✅ Java · JS · Python](solved/0048-rotate-image/) |
| 54 | [Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) | 🟡 Medium | ⭐ | [💡](HINTS.md#54) | [stub](practice/0054-spiral-matrix/) | [✅ Java · JS · Python](solved/0054-spiral-matrix/) |
| 73 | [Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/) | 🟡 Medium | ⭐ | [💡](HINTS.md#73) | [stub](practice/0073-set-matrix-zeroes/) |  |
| 202 | [Happy Number](https://leetcode.com/problems/happy-number/) | 🟢 Easy | ⭐ | [💡](HINTS.md#202) | [stub](practice/0202-happy-number/) |  |
| 66 | [Plus One](https://leetcode.com/problems/plus-one/) | 🟢 Easy | ⭐ | [💡](HINTS.md#66) | [stub](practice/0066-plus-one/) |  |
| 50 | [Pow(x, n)](https://leetcode.com/problems/powx-n/) | 🟡 Medium | ⭐ | [💡](HINTS.md#50) | [stub](practice/0050-powx-n/) |  |
| 43 | [Multiply Strings](https://leetcode.com/problems/multiply-strings/) | 🟡 Medium | ⭐ | [💡](HINTS.md#43) | [stub](practice/0043-multiply-strings/) |  |
| 2013 | [Detect Squares](https://leetcode.com/problems/detect-squares/) | 🟡 Medium | ⭐ | [💡](HINTS.md#2013) | [stub](practice/2013-detect-squares/) |  |
| 9 | [Palindrome Number](https://leetcode.com/problems/palindrome-number/) | 🟢 Easy | ➕ | [💡](HINTS.md#9) | [stub](practice/0009-palindrome-number/) |  |
| 13 | [Roman to Integer](https://leetcode.com/problems/roman-to-integer/) | 🟢 Easy | ➕ | [💡](HINTS.md#13) | [stub](practice/0013-roman-to-integer/) |  |
| 1572 | [Matrix Diagonal Sum](https://leetcode.com/problems/matrix-diagonal-sum/) | 🟢 Easy | 🎁 | [💡](HINTS.md#1572) | [stub](practice/1572-matrix-diagonal-sum/) |  |
| 168 | [Excel Sheet Column Title](https://leetcode.com/problems/excel-sheet-column-title/) | 🟢 Easy | 🎁 | [💡](HINTS.md#168) | [stub](practice/0168-excel-sheet-column-title/) |  |
| 1071 | [Greatest Common Divisor of Strings](https://leetcode.com/problems/greatest-common-divisor-of-strings/) | 🟢 Easy | ➕ | [💡](HINTS.md#1071) | [stub](practice/1071-greatest-common-divisor-of-strings/) |  |
| 12 | [Integer to Roman](https://leetcode.com/problems/integer-to-roman/) | 🟡 Medium | 🎁 | [💡](HINTS.md#12) | [stub](practice/0012-integer-to-roman/) |  |
| 59 | [Spiral Matrix II](https://leetcode.com/problems/spiral-matrix-ii/) | 🟡 Medium | ➕ | [💡](HINTS.md#59) | [stub](practice/0059-spiral-matrix-ii/) |  |
| 204 | [Count Primes](https://leetcode.com/problems/count-primes/) | 🟡 Medium | 🎁 | [💡](HINTS.md#204) | [stub](practice/0204-count-primes/) |  |
| 149 | [Max Points on a Line](https://leetcode.com/problems/max-points-on-a-line/) | 🔴 Hard | 🎁 | [💡](HINTS.md#149) | [stub](practice/0149-max-points-on-a-line/) |  |

**17 problems**: ⭐ NeetCode 150 (8) · ➕ core extra (4) · 🎁 bonus (5). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
