V.register({
  id: "bits",
  title: "Bit operations playground",
  topic: "17-bit-manipulation",
  intro: `<p>See the binary form of each operation:</p>
<ul><li><code>a &amp; b</code> keeps bits set in both, <code>a | b</code> bits set in either, <code>a ^ b</code> bits that differ. <code>x ^ x = 0</code>, <code>x ^ 0 = x</code>.</li>
<li><code>x &lt;&lt; k</code> multiplies by 2ᵏ, <code>x &gt;&gt; k</code> divides by 2ᵏ. <code>(x &gt;&gt; k) &amp; 1</code> reads bit k.</li>
<li><code>n &amp; (n - 1)</code> clears the <b>lowest set bit</b>: repeat it to count set bits (Number of 1 Bits). <code>n &amp; -n</code> isolates it.</li>
<li>XOR of a whole array cancels every pair: what's left is the <b>Single Number</b>.</li></ul>`,
  inputs: [
    { name: "a", label: "a (0-255)", type: "number", value: "44" },
    { name: "b", label: "b (0-255)", type: "number", value: "26" },
    { name: "nums", label: "nums for XOR (Single Number)", type: "array", value: "4, 1, 2, 1, 2" },
  ],
  code: [
    "// Part 1: basic operators",
    "a & b,  a | b,  a ^ b,  a << 1,  a >> 1",
    "// Part 2: count set bits of a",
    "count = 0; while n != 0: n = n & (n - 1); count++",
    "// Part 3: Single Number",
    "res = 0; for x in nums: res ^= x",
  ],
  validate: ({ a, b, nums }) => (a < 0 || a > 255 || b < 0 || b > 255 ? "a and b must be 0..255" : nums.some((x) => x < 0 || x > 255) || nums.length > 12 ? "nums: up to 12 values in 0..255" : undefined),
  run({ a, b, nums }, S) {
    const W = 9;
    const row = (label, value, cls) => ({ label, value, cls });
    const diff = (x, y) => { const c = {}; for (let k = 0; k < W; k++) if (((x >> k) & 1) !== ((y >> k) & 1)) c[k] = "path"; return c; };
    S.step(2, "Two numbers in binary.", [{ type: "bits", width: W, rows: [row("a", a), row("b", b)] }]);
    S.step(2, "<b>AND</b>: 1 only where both have 1.", [{ type: "bits", width: W, rows: [row("a", a), row("b", b), row("a & b", a & b)] }]);
    S.step(2, "<b>OR</b>: 1 where either has 1.", [{ type: "bits", width: W, rows: [row("a", a), row("b", b), row("a | b", a | b)] }]);
    S.step(2, "<b>XOR</b>: 1 where they differ (orange). Used to find differences and cancel pairs.", [{ type: "bits", width: W, rows: [row("a", a, diff(a, b)), row("b", b, diff(a, b)), row("a ^ b", a ^ b)] }]);
    S.step(2, "<b>Shifts</b>: left shift doubles, right shift halves (dropping the last bit).", [{ type: "bits", width: W, rows: [row("a", a), row("a << 1", a << 1), row("a >> 1", a >> 1)] }]);
    let n = a, count = 0;
    const hist = [row("n", n)];
    S.step(4, `Count set bits of ${a}.`, [{ type: "bits", width: W, rows: hist.slice() }, { type: "vars", values: { count } }]);
    while (n !== 0) {
      const low = n & -n;
      let k = 0; while ((low >> k) !== 1) k++;
      hist[hist.length - 1] = row(`n = ${n}`, n, { [k]: "bad" });
      hist.push(row("n - 1", n - 1, { [k]: "bad" }));
      S.step(4, `n - 1 flips the lowest set bit (bit ${k}) and every bit below it.`, [{ type: "bits", width: W, rows: hist.slice() }, { type: "vars", values: { count } }]);
      n = n & (n - 1); count++;
      hist.pop();
      hist.push(row("n & (n-1)", n));
      S.step(4, `n & (n - 1) = ${n}: exactly one set bit removed. count = ${count}.`, [{ type: "bits", width: W, rows: hist.slice() }, { type: "vars", values: { count } }]);
      if (hist.length > 6) hist.splice(0, hist.length - 6);
    }
    S.step(4, `${a} has <b>${count}</b> set bits: the loop ran once per set bit, not once per bit.`, [{ type: "bits", width: W, rows: hist.slice() }, { type: "vars", values: { count } }]);
    let res = 0;
    const rows = [row("res", 0)];
    nums.forEach((x, i) => {
      res ^= x;
      rows.push(row(`^ ${x}`, x), row("res", res));
      S.step(6, `res ^= ${x} → ${res}.`, [{ type: "array", label: "nums", values: nums, cls: { [i]: "cur" } }, { type: "bits", width: W, rows: rows.slice(-7) }]);
    });
    S.step(6, `Pairs cancelled out; the single number is <b>${res}</b>.`, [{ type: "array", label: "nums", values: nums, cls: Object.fromEntries(nums.map((x, i) => [i, x === res ? "ok" : "dim"])) }, { type: "bits", width: W, rows: [row("result", res)] }]);
  },
});
