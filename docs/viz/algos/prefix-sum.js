V.register({
  id: "prefix-sum",
  title: "Prefix sums & Product of Array Except Self",
  topic: "01-arrays-hashing",
  intro: `<p><b>Prefix sum</b>: <code>pre[i]</code> = sum of the first <i>i</i> elements. Precompute once in O(n), then any range sum is
<code>pre[r+1] - pre[l]</code> in O(1).</p>
<p>The same "accumulate from the left, then from the right" idea solves <b>Product of Array Except Self</b> without division:
<code>answer[i] = (product left of i) × (product right of i)</code>.</p>`,
  inputs: [
    { name: "nums", label: "nums", type: "array", value: "1, 2, 3, 4, 5", wide: true },
    { name: "l", label: "query l", type: "number", value: "1" },
    { name: "r", label: "query r", type: "number", value: "3" },
  ],
  code: [
    "// Part 1: prefix sums",
    "pre[0] = 0",
    "for i in 0..n-1: pre[i+1] = pre[i] + nums[i]",
    "sum(l..r) = pre[r+1] - pre[l]",
    "// Part 2: product except self",
    "res = [1]*n; prefix = 1",
    "for i in 0..n-1: res[i] = prefix; prefix *= nums[i]",
    "suffix = 1",
    "for i in n-1..0: res[i] *= suffix; suffix *= nums[i]",
    "return res",
  ],
  validate: ({ nums, l, r }) => {
    if (nums.length < 1 || nums.length > 12) return "Use 1 to 12 numbers";
    if (!(0 <= l && l <= r && r < nums.length)) return "Need 0 <= l <= r < n";
  },
  run({ nums, l, r }, S) {
    const n = nums.length;
    const pre = Array(n + 1).fill("");
    pre[0] = 0;
    const p1 = (cls, pcls, extra) => [
      { type: "array", label: "nums", values: nums, cls },
      { type: "array", label: "pre (length n+1)", values: pre, cls: pcls },
      { type: "vars", values: extra || {} },
    ];
    S.step(2, "Part 1. <code>pre[0] = 0</code>: the sum of zero elements.", p1({}, { 0: "ok" }));
    for (let i = 0; i < n; i++) {
      pre[i + 1] = pre[i] + nums[i];
      S.step(3, `<code>pre[${i + 1}] = pre[${i}] + nums[${i}] = ${pre[i]} + ${nums[i]} = ${pre[i + 1]}</code>`, p1({ [i]: "cur" }, { [i]: "vis", [i + 1]: "ok" }));
    }
    const ncls = {};
    for (let k = l; k <= r; k++) ncls[k] = "win";
    S.step(4, `sum(${l}..${r}) = <code>pre[${r + 1}] - pre[${l}] = ${pre[r + 1]} - ${pre[l]} = <b>${pre[r + 1] - pre[l]}</b></code>. O(1) per query!`,
      p1(ncls, { [r + 1]: "ok", [l]: "bad" }, { l, r, answer: pre[r + 1] - pre[l] }));

    const res = Array(n).fill(1);
    let prefix = 1, suffix = 1;
    const p2 = (cls, rcls, msg) => [
      { type: "array", label: "nums", values: nums, cls },
      { type: "array", label: "res", values: res, cls: rcls },
      { type: "vars", values: { prefix, suffix } },
    ];
    S.step(6, "Part 2. Fill <code>res</code> with products of everything to the LEFT of each index.", p2({}, {}));
    for (let i = 0; i < n; i++) {
      res[i] = prefix;
      const lc = {};
      for (let k = 0; k < i; k++) lc[k] = "win";
      lc[i] = "cur";
      S.step(7, `res[${i}] = prefix = ${prefix} (product of nums[0..${i - 1}]). Then prefix *= ${nums[i]}.`, p2(lc, { [i]: "ok" }));
      prefix *= nums[i];
    }
    S.step(8, "Now sweep from the right, multiplying in the product of everything to the RIGHT.", p2({}, {}));
    for (let i = n - 1; i >= 0; i--) {
      res[i] *= suffix;
      const rc = {};
      for (let k = i + 1; k < n; k++) rc[k] = "win";
      rc[i] = "cur";
      S.step(9, `res[${i}] *= suffix (${suffix}) → ${res[i]}. Then suffix *= ${nums[i]}.`, p2(rc, { [i]: "ok" }));
      suffix *= nums[i];
    }
    S.step(10, `Done: <b>[${res.join(", ")}]</b>, O(n) time and O(1) extra space besides the output.`, p2({}, Object.fromEntries(res.map((_, i) => [i, "ok"]))));
  },
});
