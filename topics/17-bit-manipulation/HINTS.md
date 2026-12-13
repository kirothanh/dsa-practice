# Hints: Bit Manipulation

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="136"></a>
### 136. Single Number  🟢 ⭐

[LeetCode](https://leetcode.com/problems/single-number/) · [reference solution](solved/0136-single-number/)

<details><summary>1 · Pattern</summary>

XOR everything.

</details>

<details><summary>2 · Key idea</summary>

x ^ x = 0 and x ^ 0 = x, and XOR is order-independent, so pairs cancel.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
res=0; for x: res^=x; return res
```

</details>

<a id="191"></a>
### 191. Number of 1 Bits  🟢 ⭐

[LeetCode](https://leetcode.com/problems/number-of-1-bits/)

<details><summary>1 · Pattern</summary>

n & (n-1) clears the lowest set bit.

</details>

<details><summary>2 · Key idea</summary>

Count how many times you can clear a bit before n becomes 0.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
cnt=0; while n: n&=n-1; cnt++  (Java: use n != 0 with >>> semantics for unsigned)
```

</details>

<a id="338"></a>
### 338. Counting Bits  🟢 ⭐

[LeetCode](https://leetcode.com/problems/counting-bits/) · [reference solution](solved/0338-counting-bits/)

<details><summary>1 · Pattern</summary>

DP on bits: bits[i] = bits[i >> 1] + (i & 1).

</details>

<details><summary>2 · Key idea</summary>

Shifting right drops the last bit; you already know the count for the shifted number.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
res[0]=0; for i=1..n: res[i]=res[i>>1]+(i&1)
```

</details>

<a id="190"></a>
### 190. Reverse Bits  🟢 ⭐

[LeetCode](https://leetcode.com/problems/reverse-bits/)

<details><summary>1 · Pattern</summary>

Take bits from the right of n, push them into the right of res.

</details>

<details><summary>2 · Key idea</summary>

32 iterations: res = (res << 1) | (n & 1); n >>>= 1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
res=0; repeat 32: res=(res<<1)|(n&1); n>>>=1; return res
```

</details>

<a id="268"></a>
### 268. Missing Number  🟢 ⭐

[LeetCode](https://leetcode.com/problems/missing-number/)

<details><summary>1 · Pattern</summary>

XOR indices with values (or sum formula).

</details>

<details><summary>2 · Key idea</summary>

XOR of 0..n and all values leaves exactly the missing one.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
res=n; for i: res ^= i ^ nums[i]; return res
```

</details>

<a id="371"></a>
### 371. Sum of Two Integers  🟡 ⭐

[LeetCode](https://leetcode.com/problems/sum-of-two-integers/)

<details><summary>1 · Pattern</summary>

XOR = sum without carry; AND << 1 = carry.

</details>

<details><summary>2 · Key idea</summary>

Repeat until there is no carry. In Java ints wrap naturally; in Python mask to 32 bits.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while b!=0: carry=(a&b)<<1; a=a^b; b=carry; return a
```

</details>

<a id="7"></a>
### 7. Reverse Integer  🟡 ⭐

[LeetCode](https://leetcode.com/problems/reverse-integer/)

<details><summary>1 · Pattern</summary>

Pop digits with % and /, check overflow BEFORE pushing.

</details>

<details><summary>2 · Key idea</summary>

The result must stay in [-2^31, 2^31-1] or you return 0.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while x: d=x%10 (truncate toward 0); x/=10; if res > MAX/10 or (res==MAX/10 and d>7) return 0 (same for MIN); res=res*10+d
```

</details>

<a id="67"></a>
### 67. Add Binary  🟢 ➕

[LeetCode](https://leetcode.com/problems/add-binary/)

<details><summary>1 · Pattern</summary>

Add from the right with a carry.

</details>

<details><summary>2 · Key idea</summary>

Same as decimal addition, base 2.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
i,j at ends; carry=0; while i>=0 or j>=0 or carry: s=carry+bits; out.add(s%2); carry=s/2; reverse
```

</details>

<a id="231"></a>
### 231. Power of Two  🟢 ➕

[LeetCode](https://leetcode.com/problems/power-of-two/)

<details><summary>1 · Pattern</summary>

A power of two has exactly one set bit.

</details>

<details><summary>2 · Key idea</summary>

n > 0 and n & (n-1) == 0.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
return n>0 && (n&(n-1))==0
```

</details>

<a id="461"></a>
### 461. Hamming Distance  🟢 🎁

[LeetCode](https://leetcode.com/problems/hamming-distance/)

<details><summary>1 · Pattern</summary>

XOR marks differing bits; count them.

</details>

<details><summary>2 · Key idea</summary>

popcount(x ^ y).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
z=x^y; count bits of z
```

</details>

<a id="1356"></a>
### 1356. Sort Integers by The Number of 1 Bits  🟢 🎁

[LeetCode](https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/)

<details><summary>1 · Pattern</summary>

Sort with a key (bitCount, value).

</details>

<details><summary>2 · Key idea</summary>

Java: Integer.bitCount; Python: bin(x).count('1'); JS: write a popcount.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
sort by (popcount(x), x)
```

</details>

<a id="137"></a>
### 137. Single Number II  🟡 ➕

[LeetCode](https://leetcode.com/problems/single-number-ii/)

<details><summary>1 · Pattern</summary>

Count each bit position modulo 3.

</details>

<details><summary>2 · Key idea</summary>

Bits of numbers that appear 3 times sum to a multiple of 3 in every position.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for b in 0..31: s=sum((x>>b)&1); if s%3: res|=1<<b (fix sign in Python)
```

</details>

<a id="260"></a>
### 260. Single Number III  🟡 🎁

[LeetCode](https://leetcode.com/problems/single-number-iii/)

<details><summary>1 · Pattern</summary>

XOR all -> a^b; split by any set bit of it.

</details>

<details><summary>2 · Key idea</summary>

The lowest set bit (x & -x) differs between a and b, so it separates them into two groups.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
x=xor all; low=x&-x; for n: if n&low a^=n else b^=n
```

</details>

<a id="201"></a>
### 201. Bitwise AND of Numbers Range  🟡 🎁

[LeetCode](https://leetcode.com/problems/bitwise-and-of-numbers-range/)

<details><summary>1 · Pattern</summary>

The answer is the common binary prefix of left and right.

</details>

<details><summary>2 · Key idea</summary>

Any bit below the first difference flips somewhere in the range, so it becomes 0.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
shift=0; while l!=r: l>>=1; r>>=1; shift++; return l<<shift
```

</details>

<a id="89"></a>
### 89. Gray Code  🟡 🎁

[LeetCode](https://leetcode.com/problems/gray-code/)

<details><summary>1 · Pattern</summary>

Formula: g(i) = i ^ (i >> 1).

</details>

<details><summary>2 · Key idea</summary>

Or build by reflection: prefix 0 to the list and 1 to the reversed list.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i in 0..2^n-1: res.add(i ^ (i>>1))
```

</details>
