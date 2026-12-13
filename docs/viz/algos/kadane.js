V.register({
  id: "kadane",
  title: "Kadane's algorithm: Maximum Subarray",
  topic: "15-greedy",
  intro: `<p>Scan left to right keeping <code>cur</code> = best sum of a subarray <b>ending here</b>. At each element decide greedily:
<b>extend</b> the previous subarray (<code>cur + x</code>) or <b>start fresh</b> at <code>x</code>. A negative running sum can only hurt whatever comes next, so drop it.
O(n) time, O(1) space. (It's also a tiny DP: <code>cur[i] = max(x, cur[i-1] + x)</code>.)</p>`,
  inputs: [{ name: "nums", label: "nums", type: "array", value: "-2, 1, -3, 4, -1, 2, 1, -5, 4", wide: true }],
  presets: [{ label: "All negative", values: { nums: "-3, -1, -2" } }],
  code: [
    "cur = 0; best = -inf",
    "for x in nums:",
    "  cur = max(x, cur + x)       // extend or restart",
    "  best = max(best, cur)",
    "return best",
  ],
  validate: ({ nums }) => (nums.length < 1 || nums.length > 16 ? "Use 1 to 16 numbers" : undefined),
  run({ nums }, S) {
    let cur = 0, best = -Infinity, start = 0, bestR = null;
    const snap = (i, cls) => [{ type: "array", label: "nums", values: nums, pointers: i == null ? {} : { i }, range: i == null ? null : [start, i], cls },
      { type: "vars", values: { cur, best, "current window": i == null ? "-" : `[${start}..${i}]`, "best window": bestR ? `[${bestR}]` : "-" } }];
    S.step(1, "Nothing scanned yet.", snap(null, {}));
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      if (cur + x < x) {
        S.step(3, `cur + x = ${cur} + ${x} = ${cur + x} < ${x}: the running sum is negative and only drags x down. <b>Restart</b> at index ${i}.`, snap(i, { [i]: "bad" }));
        cur = x; start = i;
      } else {
        cur = cur + x;
        S.step(3, `Extend: cur = ${cur}.`, snap(i, { [i]: "cur" }));
      }
      if (cur > best) { best = cur; bestR = [start, i]; S.step(4, `New best = <b>${best}</b> for subarray [${start}..${i}].`, snap(i, { [i]: "ok" })); }
      else S.step(4, `best stays ${best}.`, snap(i, { [i]: "cur" }));
    }
    const cls = {};
    for (let k = bestR[0]; k <= bestR[1]; k++) cls[k] = "ok";
    S.step(5, `Maximum subarray sum = <b>${best}</b> (indices ${bestR[0]}..${bestR[1]}).`, [{ type: "array", label: "nums", values: nums, cls }, { type: "vars", values: { best } }]);
  },
});
