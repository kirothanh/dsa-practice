# 17 · Bit Manipulation

[Roadmap](../../README.md) · ← [Intervals](../16-intervals/README.md) · next → [Math & Geometry](../18-math-geometry/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Bit operations playground: AND/OR/XOR, shifts, n & (n-1), Single Number](https://kirothanh.github.io/dsa-practice/viz.html?id=bits)

**Big idea:** an integer is a row of bits. A handful of identities (**XOR cancels pairs**, **`n & (n-1)` drops the lowest set bit**,
**shifts multiply/divide by 2**) solve whole problem families in O(1) extra space.

---

## 1. Binary refresher

```text
bit index:   7 6 5 4 3 2 1 0
44       =   0 0 1 0 1 1 0 0   = 32 + 8 + 4
26       =   0 0 0 1 1 0 1 0   = 16 + 8 + 2
```
**Two's complement** (how negatives are stored): `-x = ~x + 1`. The highest bit is the sign. `-1` is all ones.

## 2. The operators

| Op | Meaning | 44 op 26 | Use |
|---|---|---|---|
| `a & b` | 1 if both 1 | `00001000` = 8 | test / clear bits, masks |
| `a \| b` | 1 if either 1 | `00111110` = 62 | set bits |
| `a ^ b` | 1 if different | `00110110` = 54 | toggle, find differences, cancel pairs |
| `~a` | flip all bits | | build masks |
| `a << k` | shift left = × 2ᵏ | `44 << 1` = 88 | build masks `1 << k` |
| `a >> k` | arithmetic shift right = ÷ 2ᵏ (keeps sign) | `44 >> 1` = 22 | |
| `a >>> k` | logical shift right (fills 0s) | Java/JS only | treat ints as unsigned |

▶ [Try them on your own numbers](https://kirothanh.github.io/dsa-practice/viz.html?id=bits)

## 3. Identities worth memorising

| Expression | Effect |
|---|---|
| `(n >> k) & 1` | read bit k |
| `n \| (1 << k)` | set bit k |
| `n & ~(1 << k)` | clear bit k |
| `n ^ (1 << k)` | toggle bit k |
| `n & (n - 1)` | **clear the lowest set bit** |
| `n & -n` | **isolate the lowest set bit** |
| `n > 0 && (n & (n - 1)) == 0` | n is a power of two |
| `x ^ x = 0`, `x ^ 0 = x`, XOR is commutative & associative | pairs cancel in any order |

### Why `n & (n - 1)` drops the lowest 1
```text
n     = 0101 1000
n - 1 = 0101 0111      ← subtracting 1 flips the lowest 1 and every 0 below it
AND   = 0101 0000      ← that lowest 1 is gone, everything above is unchanged
```
Counting set bits: repeat until `n == 0`. The loop runs once **per set bit**.

## 4. Patterns

### XOR cancellation
```text
Single Number: [4, 1, 2, 1, 2]
0 ^ 4 = 4, ^1 = 5, ^2 = 7, ^1 = 6, ^2 = 4 → 4    (pairs vanish)
```
* Missing Number: XOR all indices `0..n` and all values: everything appears twice except the missing one.
* Single Number III (two singles): `x = a ^ b`; split numbers by the lowest set bit of `x` (`x & -x`), XOR each group.

### Counting bits per position
Single Number II (others appear 3 times): for each of 32 bit positions sum the bits mod 3.

### DP on bits
Counting Bits: `bits[i] = bits[i >> 1] + (i & 1)`. Dropping the last bit gives a smaller, already-solved number.

### Adding without `+`
`a ^ b` = sum without carries, `(a & b) << 1` = the carries. Repeat until carry is 0. (Python needs a 32-bit mask: `0xFFFFFFFF`.)

### Bitmasks as sets
A subset of `n ≤ 20` items fits in an int: `mask >> i & 1` = "item i is in". Iterate all subsets with `for (mask = 0; mask < 1 << n; mask++)`.
(This is the basis of bitmask DP, an advanced topic.)

## 5. Language differences (important!)

| | Java | JavaScript | Python |
|---|---|---|---|
| int size | 32-bit `int`, 64-bit `long` | bit ops convert to **32-bit signed** | **unbounded** ints |
| unsigned shift | `>>>` | `>>>` (result is unsigned 32-bit) | none: mask with `& 0xFFFFFFFF` |
| popcount | `Integer.bitCount(n)` | write the `n & (n-1)` loop | `bin(n).count("1")` / `n.bit_count()` (3.10+) |
| binary string | `Integer.toBinaryString(n)` | `(n >>> 0).toString(2)` | `bin(n)` / `format(n, '032b')` |
| reverse bits | `Integer.reverse(n)` | loop | loop |
| overflow on reverse integer | check before `res * 10 + d` | numbers are doubles: check range manually | check range manually |

Python negative numbers have infinitely many leading 1s: `-1 >> 1 == -1`. When a problem talks about 32-bit integers, mask with `0xFFFFFFFF`
and convert back: `x if x < 2**31 else x - 2**32`.

## 6. How to recognize it
* "Every element appears twice/three times except …" → XOR / bit counting.
* "Without using + or -", "power of two", "number of 1 bits", "Hamming distance".
* O(1) extra space required with numbers in a known range.
* Subsets of ≤ 20 items → bitmask.

## 7. Pitfalls
* Operator precedence: `n & 1 == 0` parses as `n & (1 == 0)` in Java/JS/C. Write `(n & 1) == 0`.
* Java `>>` on negatives keeps the sign: for "unsigned" problems (Number of 1 Bits, Reverse Bits) use `>>>` and loop while `n != 0`.
* `1 << 31` is negative in Java/JS `int`; `1L << 40` needs `long` in Java.

## 8. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| bit k of n | `(n >> k) & 1` | `(n >> k) & 1` | `(n >> k) & 1` |
| lowest set bit | `n & -n` / `Integer.lowestOneBit(n)` | `n & -n` | `n & -n` |
| count ones | `Integer.bitCount(n)` | loop `n &= n - 1` | `bin(n).count('1')` |
| to unsigned 32 | `n & 0xFFFFFFFFL` | `n >>> 0` | `n & 0xFFFFFFFF` |
| parse binary | `Integer.parseInt(s, 2)` | `parseInt(s, 2)` | `int(s, 2)` |

## 9. Study order
**Single Number** → Number of 1 Bits → **Counting Bits** → Power of Two → Missing Number → Reverse Bits → Hamming Distance →
Add Binary → Sum of Two Integers → Reverse Integer → Single Number II / III.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 136 | [Single Number](https://leetcode.com/problems/single-number/) | 🟢 Easy | ⭐ | [💡](HINTS.md#136) | [stub](practice/0136-single-number/) | [✅ Java · JS · Python](solved/0136-single-number/) |
| 191 | [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) | 🟢 Easy | ⭐ | [💡](HINTS.md#191) | [stub](practice/0191-number-of-1-bits/) |  |
| 338 | [Counting Bits](https://leetcode.com/problems/counting-bits/) | 🟢 Easy | ⭐ | [💡](HINTS.md#338) | [stub](practice/0338-counting-bits/) | [✅ Java · JS · Python](solved/0338-counting-bits/) |
| 190 | [Reverse Bits](https://leetcode.com/problems/reverse-bits/) | 🟢 Easy | ⭐ | [💡](HINTS.md#190) | [stub](practice/0190-reverse-bits/) |  |
| 268 | [Missing Number](https://leetcode.com/problems/missing-number/) | 🟢 Easy | ⭐ | [💡](HINTS.md#268) | [stub](practice/0268-missing-number/) |  |
| 371 | [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/) | 🟡 Medium | ⭐ | [💡](HINTS.md#371) | [stub](practice/0371-sum-of-two-integers/) |  |
| 7 | [Reverse Integer](https://leetcode.com/problems/reverse-integer/) | 🟡 Medium | ⭐ | [💡](HINTS.md#7) | [stub](practice/0007-reverse-integer/) |  |
| 67 | [Add Binary](https://leetcode.com/problems/add-binary/) | 🟢 Easy | ➕ | [💡](HINTS.md#67) | [stub](practice/0067-add-binary/) |  |
| 231 | [Power of Two](https://leetcode.com/problems/power-of-two/) | 🟢 Easy | ➕ | [💡](HINTS.md#231) | [stub](practice/0231-power-of-two/) |  |
| 461 | [Hamming Distance](https://leetcode.com/problems/hamming-distance/) | 🟢 Easy | 🎁 | [💡](HINTS.md#461) | [stub](practice/0461-hamming-distance/) |  |
| 1356 | [Sort Integers by The Number of 1 Bits](https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/) | 🟢 Easy | 🎁 | [💡](HINTS.md#1356) | [stub](practice/1356-sort-integers-by-the-number-of-1-bits/) |  |
| 137 | [Single Number II](https://leetcode.com/problems/single-number-ii/) | 🟡 Medium | ➕ | [💡](HINTS.md#137) | [stub](practice/0137-single-number-ii/) |  |
| 260 | [Single Number III](https://leetcode.com/problems/single-number-iii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#260) | [stub](practice/0260-single-number-iii/) |  |
| 201 | [Bitwise AND of Numbers Range](https://leetcode.com/problems/bitwise-and-of-numbers-range/) | 🟡 Medium | 🎁 | [💡](HINTS.md#201) | [stub](practice/0201-bitwise-and-of-numbers-range/) |  |
| 89 | [Gray Code](https://leetcode.com/problems/gray-code/) | 🟡 Medium | 🎁 | [💡](HINTS.md#89) | [stub](practice/0089-gray-code/) |  |

**15 problems**: ⭐ NeetCode 150 (7) · ➕ core extra (3) · 🎁 bonus (5). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
