V.register({
  id: "subsets",
  title: "Decision tree: Subsets & Combination Sum",
  topic: "10-backtracking",
  intro: `<p>Backtracking = DFS over a <b>decision tree</b>. At each node you <b>choose</b>, <b>explore</b> (recurse), then <b>un-choose</b> (undo) so the next branch starts clean.</p>
<ul><li><code>subsets</code>: level <i>i</i> decides "include nums[i] or not" → 2ⁿ leaves, each leaf is a subset.</li>
<li><code>combo</code> (Combination Sum): each node loops over candidates from <code>start</code> (reuse allowed, so pass <code>i</code>, not <code>i+1</code>).
Sorted input lets us <b>prune</b>: once a candidate exceeds the remaining target, every later one does too.</li></ul>`,
  inputs: [
    { name: "mode", label: "mode (subsets | combo)", type: "string", value: "subsets" },
    { name: "nums", label: "nums / candidates", type: "array", value: "1, 2, 3" },
    { name: "target", label: "target (combo)", type: "number", value: "7" },
  ],
  presets: [{ label: "Combination Sum", values: { mode: "combo", nums: "2, 3, 6, 7", target: "7" } }],
  code: (inp) => inp.mode.trim() === "combo" ? [
    "sort(candidates)",
    "function dfs(start, remain):",
    "  if remain == 0: result.add(copy(path)); return",
    "  for i in start..n-1:",
    "    if cand[i] > remain: break        // prune",
    "    path.push(cand[i])                // choose",
    "    dfs(i, remain - cand[i])          // explore (reuse i)",
    "    path.pop()                        // un-choose",
  ] : [
    "function dfs(i):",
    "  if i == n: result.add(copy(path)); return",
    "  path.push(nums[i])      // choose: include nums[i]",
    "  dfs(i + 1)",
    "  path.pop()              // un-choose",
    "  dfs(i + 1)              // exclude nums[i]",
  ],
  validate: ({ mode, nums, target }) => {
    const m = mode.trim();
    if (!["subsets", "combo"].includes(m)) return "mode must be subsets or combo";
    if (m === "subsets" && nums.length > 4) return "Subsets: use at most 4 numbers (2^n leaves)";
    if (m === "combo" && (nums.some((x) => x <= 0) || target > 12 || nums.length > 5)) return "Combo: positive candidates (max 5), target <= 12";
  },
  run({ mode, nums, target }, S) {
    const path = [], result = [];
    let cur = null;
    const mk = (label, edge) => ({ label, edge, children: [], cls: "" });
    const root = mk(mode.trim() === "combo" ? target : "∅", null);
    const snap = () => [{ type: "row", panels: [{ type: "tree", label: "decision tree", root: structuredClone(root), gapX: 46, gapY: 62 }, { type: "stack", label: "path", values: path.slice() }] },
      { type: "set", label: `result (${result.length})`, values: result.map((r) => `[${r.join(",")}]`) }];
    const setCls = (n, c) => { n.cls = c; };
    if (mode.trim() === "subsets") {
      const dfs = (i, node) => {
        setCls(node, "cur");
        if (i === nums.length) {
          result.push(path.slice()); setCls(node, "ok"); node.under = `[${path.join(",")}]`;
          S.step(2, `Leaf: record subset <b>[${path.join(", ")}]</b>.`, snap()); return;
        }
        S.step(1, `Decide about nums[${i}] = ${nums[i]}. Path so far [${path.join(", ")}].`, snap());
        path.push(nums[i]);
        const a = mk(nums[i], "+" + nums[i]); node.children.push(a); setCls(node, "win");
        S.step(3, `Choose: include ${nums[i]}.`, snap());
        dfs(i + 1, a);
        path.pop();
        S.step(5, `Un-choose: remove ${nums[i]} (back to [${path.join(", ")}]).`, snap());
        const b = mk("·", "−" + nums[i]); node.children.push(b);
        S.step(6, `Now explore the branch that excludes ${nums[i]}.`, snap());
        dfs(i + 1, b);
        setCls(node, "dim");
      };
      dfs(0, root);
      S.step(1, `All 2^${nums.length} = ${result.length} subsets generated.`, snap());
      return;
    }
    const cand = nums.slice().sort((a, b) => a - b);
    const dfs = (start, remain, node) => {
      setCls(node, "cur");
      if (remain === 0) { result.push(path.slice()); setCls(node, "ok"); S.step(3, `remain = 0: record <b>[${path.join(", ")}]</b>.`, snap()); return; }
      S.step(2, `dfs(start=${start}, remain=${remain}), path [${path.join(", ")}].`, snap());
      for (let i = start; i < cand.length; i++) {
        if (cand[i] > remain) {
          const dead = mk("✗", "+" + cand[i]); dead.cls = "bad"; dead.small = true; node.children.push(dead);
          S.step(5, `${cand[i]} > ${remain}: prune. Candidates are sorted, so every later one is too big as well → break.`, snap());
          break;
        }
        path.push(cand[i]);
        const child = mk(remain - cand[i], "+" + cand[i]); node.children.push(child); setCls(node, "win");
        S.step(6, `Choose ${cand[i]} → remain ${remain - cand[i]}.`, snap());
        dfs(i, remain - cand[i], child);
        if (child.cls === "cur" || child.cls === "win") setCls(child, "dim");
        path.pop();
        S.step(8, `Un-choose ${cand[i]} (path [${path.join(", ")}]).`, snap());
      }
      if (node.cls !== "ok") setCls(node, "dim");
    };
    dfs(0, target, root);
    S.step(2, `Done: ${result.length} combination(s) sum to ${target}.`, snap());
  },
});
