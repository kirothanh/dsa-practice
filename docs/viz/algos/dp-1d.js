V.register({
  id: "dp-1d",
  title: "From recursion to memo to table: House Robber",
  topic: "13-1d-dp",
  intro: `<p><b>House Robber</b>: no two adjacent houses. Let <code>rob(i)</code> = best loot from houses <code>0..i</code>:
<code>rob(i) = max(rob(i-1), rob(i-2) + nums[i])</code> (skip house i, or take it).</p>
<p>Use <code>stage</code> to compare the three versions of the same recurrence:</p>
<ul><li><code>naive</code>: plain recursion. The same subproblems are solved again and again (red) → O(2ⁿ).</li>
<li><code>memo</code>: top-down with a cache: each <code>rob(i)</code> is computed once; repeats are cache hits (green) → O(n).</li>
<li><code>table</code>: bottom-up: fill <code>dp[0..n-1]</code> left to right, then keep only two variables → O(n) time, O(1) space.</li></ul>`,
  inputs: [{ name: "nums", label: "house values", type: "array", value: "2, 7, 9, 3, 1", wide: true }, { name: "stage", label: "stage (naive | memo | table)", type: "string", value: "naive" }],
  presets: [{ label: "memo", values: { stage: "memo" } }, { label: "table", values: { stage: "table" } }],
  code: (inp) => inp.stage.trim() === "table" ? [
    "dp[0] = nums[0]",
    "dp[1] = max(nums[0], nums[1])",
    "for i in 2..n-1:",
    "  dp[i] = max(dp[i-1], dp[i-2] + nums[i])",
    "return dp[n-1]       // only dp[i-1], dp[i-2] are needed → O(1) space",
  ] : [
    "function rob(i):",
    "  if i < 0: return 0",
    inp.stage.trim() === "memo" ? "  if i in memo: return memo[i]        // cache hit" : "  // no cache: recompute every time",
    "  res = max(rob(i - 1), rob(i - 2) + nums[i])",
    inp.stage.trim() === "memo" ? "  memo[i] = res" : "",
    "  return res",
  ],
  validate: ({ nums, stage }) => {
    if (!["naive", "memo", "table"].includes(stage.trim())) return "stage must be naive, memo or table";
    if (nums.length < 2 || nums.length > (stage.trim() === "naive" ? 6 : 10)) return stage.trim() === "naive" ? "naive: use 2 to 6 houses (it's exponential!)" : "Use 2 to 10 houses";
  },
  run({ nums, stage }, S) {
    const st = stage.trim(), n = nums.length;
    if (st === "table") {
      const dp = Array(n).fill("");
      const snap = (cls, dcls) => [{ type: "array", label: "nums", values: nums, cls }, { type: "array", label: "dp[i] = best loot from houses 0..i", values: dp, cls: dcls }];
      dp[0] = nums[0];
      S.step(1, `dp[0] = ${nums[0]}: only one house.`, snap({ 0: "cur" }, { 0: "ok" }));
      dp[1] = Math.max(nums[0], nums[1]);
      S.step(2, `dp[1] = max(${nums[0]}, ${nums[1]}) = ${dp[1]}.`, snap({ 0: "win", 1: "win" }, { 1: "ok" }));
      for (let i = 2; i < n; i++) {
        S.step(3, `House ${i} (value ${nums[i]}): skip it → dp[${i - 1}] = ${dp[i - 1]}, or take it → dp[${i - 2}] + ${nums[i]} = ${dp[i - 2] + nums[i]}.`, snap({ [i]: "cur" }, { [i - 1]: "win", [i - 2]: "vis" }));
        dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i]);
        S.step(4, `dp[${i}] = <b>${dp[i]}</b> (${dp[i] === dp[i - 1] ? "skip" : "take"} house ${i}).`, snap({ [i]: dp[i] === dp[i - 1] ? "dim" : "ok" }, { [i]: "ok" }));
      }
      S.step(5, `Answer dp[${n - 1}] = <b>${dp[n - 1]}</b>. Each cell only looks two cells back, so two variables are enough.`, snap({}, { [n - 1]: "ok" }));
      return;
    }
    const memo = st === "memo" ? {} : null;
    const seenCount = {};
    let calls = 0;
    const root = { label: `r(${n - 1})`, children: [], cls: "" };
    const stack = [];
    const snap = () => [{ type: "row", panels: [{ type: "tree", label: "call tree", root: structuredClone(root), gapX: 46, gapY: 58 }, { type: "stack", label: "call stack", values: stack.slice() }] },
      { type: "row", panels: [{ type: "array", label: "nums", values: nums, small: true }, ...(memo ? [{ type: "map", label: "memo", head: ["i", "rob(i)"], entries: Object.entries(memo).map(([k, v]) => [+k, v]) }] : []), { type: "vars", values: { calls } }] }];
    const rob = (i, node) => {
      calls++;
      seenCount[i] = (seenCount[i] || 0) + 1;
      node.cls = "cur";
      if (i < 0) { node.cls = "dim"; node.note = 0; S.step(2, `rob(${i}): no houses → 0.`, snap()); return 0; }
      if (memo && memo[i] != null) { node.cls = "ok"; node.note = memo[i]; S.step(3, `rob(${i}) is cached: <b>${memo[i]}</b>, no recursion needed!`, snap()); return memo[i]; }
      if (!memo && seenCount[i] > 1) node.cls = "bad";
      stack.push(`rob(${i})`);
      S.step(1, !memo && seenCount[i] > 1 ? `rob(${i}) is being computed for the <b>${seenCount[i]}${seenCount[i] === 2 ? "nd" : seenCount[i] === 3 ? "rd" : "th"} time</b>: wasted work.` : `Call rob(${i}).`, snap());
      const a = { label: `r(${i - 1})`, edge: "skip", children: [], cls: "" }; node.children.push(a);
      S.step(4, `Option 1: skip house ${i} → rob(${i - 1}).`, snap());
      const ra = rob(i - 1, a);
      const b = { label: `r(${i - 2})`, edge: `+${nums[i]}`, children: [], cls: "" }; node.children.push(b);
      S.step(4, `Option 2: take house ${i} (${nums[i]}) → rob(${i - 2}) + ${nums[i]}.`, snap());
      const rb = rob(i - 2, b) + nums[i];
      const res = Math.max(ra, rb);
      node.note = res;
      if (node.cls !== "bad") node.cls = "win";
      if (memo) { memo[i] = res; S.step(5, `Store memo[${i}] = ${res}.`, snap()); }
      stack.pop();
      S.step(6, `rob(${i}) = max(${ra}, ${rb}) = <b>${res}</b>.`, snap());
      return res;
    };
    const ans = rob(n - 1, root);
    S.step(6, `Answer <b>${ans}</b> using <b>${calls}</b> calls. ${memo ? "With memoization the call count grows linearly." : "Red nodes are repeated subproblems. Try stage = memo to see them disappear."}`, snap());
  },
});
