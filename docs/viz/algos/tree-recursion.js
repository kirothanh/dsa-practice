V.register({
  id: "tree-recursion",
  title: "Recursion with a call stack: max depth & diameter",
  topic: "07-trees",
  intro: `<p>The tree recursion recipe: <b>trust</b> that the recursive call returns the right answer for each subtree, then <b>combine</b> them at the current node.</p>
<p><code>height(node) = 1 + max(height(left), height(right))</code>, the answer to <b>Maximum Depth</b>. While we're at it, the longest path through a node has
<code>L + R</code> edges; tracking the maximum over all nodes gives the <b>Diameter</b>. Watch the call stack grow and unwind; the number next to each node is the value it returned.</p>`,
  inputs: [{ name: "tree", label: "tree (level order)", type: "string", value: "[1, 2, 3, 4, 5, null, null, 6, null, null, 7]", wide: true }],
  presets: [{ label: "balanced", values: { tree: "[1,2,3,4,5,6,7]" } }],
  code: [
    "function height(node):",
    "  if node == null: return 0",
    "  L = height(node.left)",
    "  R = height(node.right)",
    "  best = max(best, L + R)     // diameter through node",
    "  return 1 + max(L, R)",
  ],
  validate: ({ tree }) => (V.parseTreeArray(tree).filter((x) => x != null).length > 15 ? "Use at most 15 nodes" : undefined),
  run({ tree }, S) {
    const root = V.treeFromArray(V.parseTreeArray(tree));
    const ret = {}, stack = [];
    let cur = null, best = 0, bestNode = null;
    const style = (n) => ({ cls: n.id === cur ? "cur" : n.id === bestNode && ret[n.id] != null ? "path" : ret[n.id] != null ? "ok" : stack.some((f) => f.id === n.id) ? "win" : "", note: ret[n.id] != null ? "h=" + ret[n.id] : null });
    const snap = () => [{ type: "row", panels: [
      { type: "tree", label: "tree", root: V.treeView(root, style), binary: true },
      { type: "stack", label: "call stack", values: stack.map((f) => `height(${f.val}) L=${f.L ?? "?"} R=${f.R ?? "?"}`) },
      { type: "vars", label: "global", values: { "best (diameter)": best, "best at node": bestNode == null ? "-" : stack.length || true ? (findVal(root, bestNode)) : "-" } },
    ] }];
    function findVal(n, id) { if (!n) return null; if (n.id === id) return n.val; return findVal(n.left, id) ?? findVal(n.right, id); }
    function height(n) {
      if (!n) { S.step(2, "null → return 0.", snap()); return 0; }
      const f = { id: n.id, val: n.val, L: null, R: null };
      stack.push(f); cur = n.id;
      S.step(1, `Call height(${n.val}). Pushed on the call stack.`, snap());
      S.step(3, `Ask the left subtree of ${n.val}.`, snap());
      f.L = height(n.left); cur = n.id;
      S.step(3, `Left subtree of ${n.val} has height L = ${f.L}.`, snap());
      S.step(4, `Ask the right subtree of ${n.val}.`, snap());
      f.R = height(n.right); cur = n.id;
      S.step(4, `Right subtree of ${n.val} has height R = ${f.R}.`, snap());
      if (f.L + f.R > best) { best = f.L + f.R; bestNode = n.id; S.step(5, `Path through ${n.val} has L + R = <b>${best}</b> edges: new best diameter!`, snap()); }
      else S.step(5, `Path through ${n.val}: ${f.L} + ${f.R} = ${f.L + f.R} edges (best stays ${best}).`, snap());
      ret[n.id] = 1 + Math.max(f.L, f.R);
      stack.pop(); cur = null;
      S.step(6, `height(${n.val}) returns 1 + max(${f.L}, ${f.R}) = <b>${ret[n.id]}</b>. Popped from the call stack.`, snap());
      return ret[n.id];
    }
    const h = height(root);
    S.step(6, `Max depth = <b>${h}</b>, diameter = <b>${best}</b> edges. Each node was visited once: O(n) time, O(height) stack space.`, snap());
  },
});
