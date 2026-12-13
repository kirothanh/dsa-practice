# Hints: Math & Geometry

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="48"></a>
### 48. Rotate Image  🟡 ⭐

[LeetCode](https://leetcode.com/problems/rotate-image/) · [reference solution](solved/0048-rotate-image/)

<details><summary>1 · Pattern</summary>

Transpose, then reverse each row.

</details>

<details><summary>2 · Key idea</summary>

Rotating 90 degrees clockwise maps (r, c) -> (c, n-1-r). Transpose does (r,c)->(c,r); row reverse fixes the column.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for r: for c>r: swap(m[r][c], m[c][r]); for row: reverse(row)
```

</details>

<a id="54"></a>
### 54. Spiral Matrix  🟡 ⭐

[LeetCode](https://leetcode.com/problems/spiral-matrix/) · [reference solution](solved/0054-spiral-matrix/)

<details><summary>1 · Pattern</summary>

Four boundaries: top, bottom, left, right.

</details>

<details><summary>2 · Key idea</summary>

Walk right on top, down on right, left on bottom, up on left, shrinking a boundary after each side. Re-check bounds before the last two sides.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while t<=b and l<=r: top row; t++; right col; r--; if t<=b: bottom row; b--; if l<=r: left col; l++
```

</details>

<a id="73"></a>
### 73. Set Matrix Zeroes  🟡 ⭐

[LeetCode](https://leetcode.com/problems/set-matrix-zeroes/)

<details><summary>1 · Pattern</summary>

Use the first row/column as marker storage (O(1) space).

</details>

<details><summary>2 · Key idea</summary>

Remember separately whether row 0 itself must be zeroed.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
mark m[r][0]=m[0][c]=0 for zero cells; zero inner cells using markers; then handle row 0 and col 0
```

</details>

<a id="202"></a>
### 202. Happy Number  🟢 ⭐

[LeetCode](https://leetcode.com/problems/happy-number/)

<details><summary>1 · Pattern</summary>

Cycle detection (hash set or fast/slow).

</details>

<details><summary>2 · Key idea</summary>

The digit-square sequence either reaches 1 or loops forever.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
slow=n; fast=next(n); while fast!=1 and slow!=fast: slow=next(slow); fast=next(next(fast)); return fast==1
```

</details>

<a id="66"></a>
### 66. Plus One  🟢 ⭐

[LeetCode](https://leetcode.com/problems/plus-one/)

<details><summary>1 · Pattern</summary>

Add from the last digit, carry 9s.

</details>

<details><summary>2 · Key idea</summary>

Trailing 9s become 0; if every digit was 9 prepend a 1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i=n-1..0: if d[i]<9: d[i]++; return d; d[i]=0; return [1]+d
```

</details>

<a id="50"></a>
### 50. Pow(x, n)  🟡 ⭐

[LeetCode](https://leetcode.com/problems/powx-n/)

<details><summary>1 · Pattern</summary>

Fast exponentiation (binary exponentiation).

</details>

<details><summary>2 · Key idea</summary>

x^n = (x^2)^(n/2), times x when n is odd. Negative n -> 1/x. Use long for n = -2^31.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
N=abs(long n); res=1; while N: if N&1 res*=x; x*=x; N>>=1; return n<0 ? 1/res : res
```

</details>

<a id="43"></a>
### 43. Multiply Strings  🟡 ⭐

[LeetCode](https://leetcode.com/problems/multiply-strings/)

<details><summary>1 · Pattern</summary>

Grade-school multiplication into a result array.

</details>

<details><summary>2 · Key idea</summary>

digit i times digit j lands in positions i+j and i+j+1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
res[m+n]; for i desc: for j desc: p=d1*d2+res[i+j+1]; res[i+j+1]=p%10; res[i+j]+=p/10; strip zeros
```

</details>

<a id="2013"></a>
### 2013. Detect Squares  🟡 ⭐

[LeetCode](https://leetcode.com/problems/detect-squares/)

<details><summary>1 · Pattern</summary>

Count points; use each point as the diagonal corner.

</details>

<details><summary>2 · Key idea</summary>

For query (x,y) and a stored point (px,py) with |px-x|==|py-y|!=0, the other corners are (x,py) and (px,y).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
count(q): for (px,py),c in points: if valid diagonal: total += c * cnt[(x,py)] * cnt[(px,y)]
```

</details>

<a id="9"></a>
### 9. Palindrome Number  🟢 ➕

[LeetCode](https://leetcode.com/problems/palindrome-number/)

<details><summary>1 · Pattern</summary>

Reverse half of the digits.

</details>

<details><summary>2 · Key idea</summary>

Negative numbers and numbers ending with 0 (except 0) are not palindromes.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if x<0 or (x%10==0 and x!=0) false; rev=0; while x>rev: rev=rev*10+x%10; x/=10; return x==rev or x==rev/10
```

</details>

<a id="13"></a>
### 13. Roman to Integer  🟢 ➕

[LeetCode](https://leetcode.com/problems/roman-to-integer/)

<details><summary>1 · Pattern</summary>

Subtract when a smaller symbol precedes a larger one.

</details>

<details><summary>2 · Key idea</summary>

Scan left to right comparing with the next symbol.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: v=val[s[i]]; if i+1<n and v<val[s[i+1]] total-=v else total+=v
```

</details>

<a id="1572"></a>
### 1572. Matrix Diagonal Sum  🟢 🎁

[LeetCode](https://leetcode.com/problems/matrix-diagonal-sum/)

<details><summary>1 · Pattern</summary>

Primary diagonal (i,i) + secondary (i, n-1-i).

</details>

<details><summary>2 · Key idea</summary>

Subtract the centre once when n is odd.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: s+=m[i][i]+m[i][n-1-i]; if n odd s-=m[n/2][n/2]
```

</details>

<a id="168"></a>
### 168. Excel Sheet Column Title  🟢 🎁

[LeetCode](https://leetcode.com/problems/excel-sheet-column-title/)

<details><summary>1 · Pattern</summary>

Base 26 without a zero digit.

</details>

<details><summary>2 · Key idea</summary>

Subtract 1 before taking % 26.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while n: n--; out.add('A'+n%26); n/=26; reverse
```

</details>

<a id="1071"></a>
### 1071. Greatest Common Divisor of Strings  🟢 ➕

[LeetCode](https://leetcode.com/problems/greatest-common-divisor-of-strings/)

<details><summary>1 · Pattern</summary>

If s1+s2 != s2+s1 there is no answer; otherwise the gcd of lengths.

</details>

<details><summary>2 · Key idea</summary>

Euclid: gcd(a,b) = gcd(b, a%b).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if a+b!=b+a return ''; return a[0:gcd(len(a),len(b))]
```

</details>

<a id="12"></a>
### 12. Integer to Roman  🟡 🎁

[LeetCode](https://leetcode.com/problems/integer-to-roman/)

<details><summary>1 · Pattern</summary>

Greedy over a value table including the subtractive pairs (900, 400, 90, 40, 9, 4).

</details>

<details><summary>2 · Key idea</summary>

Take the largest symbol that fits, repeat.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for (v,sym) in table: while n>=v: out+=sym; n-=v
```

</details>

<a id="59"></a>
### 59. Spiral Matrix II  🟡 ➕

[LeetCode](https://leetcode.com/problems/spiral-matrix-ii/)

<details><summary>1 · Pattern</summary>

Same boundaries as Spiral Matrix, writing 1..n^2.

</details>

<details><summary>2 · Key idea</summary>

Use the same four-boundary loop, writing instead of reading.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
k=1; boundary loop; m[r][c]=k++
```

</details>

<a id="204"></a>
### 204. Count Primes  🟡 🎁

[LeetCode](https://leetcode.com/problems/count-primes/)

<details><summary>1 · Pattern</summary>

Sieve of Eratosthenes.

</details>

<details><summary>2 · Key idea</summary>

Start crossing out at i*i: smaller multiples were crossed out by smaller primes.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
isPrime[2..n-1]=true; for i while i*i<n: if isPrime[i]: for j=i*i; j<n; j+=i: isPrime[j]=false
```

</details>

<a id="149"></a>
### 149. Max Points on a Line  🔴 🎁

[LeetCode](https://leetcode.com/problems/max-points-on-a-line/)

<details><summary>1 · Pattern</summary>

For each anchor point, group the others by reduced slope (dy/g, dx/g).

</details>

<details><summary>2 · Key idea</summary>

Normalise the sign so the same slope always gets the same key; avoid floating point.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: map={}; for j>i: dx,dy; g=gcd; normalise; map[(dy,dx)]++; best=max(best, max(map)+1)
```

</details>
