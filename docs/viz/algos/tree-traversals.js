V.register({
  id: "tree-traversals",
  title: "Pre / In / Post-order DFS and level-order BFS",
  topic: "07-trees",
  intro: `<p>All DFS orders walk the tree the same way; they differ only in <b>when you visit</b> the node relative to its children:</p>
<ul><li><b>pre</b>-order: node, left, right (copy/serialize a tree)</li><li><b>in</b>-order: left, node, right (a BST comes out <b>sorted</b>)</li>
<li><b>post</b>-order: left, right, node (compute from children: heights, deletes)</li><li><b>level</b>-order: BFS with a queue, level by level</li></ul>
<p>Tree input uses LeetCode's level-order format with <code>null</code> for missing children.</p>`,
  inputs: [
    { name: "mode", label: "mode (pre | in | post | level)", type: "string", value: "in" },
    { name: "tree", label: "tree (level order)", type: "string", value: "[4, 2, 6, 1, 3, 5, 7]", wide: true },
  ],
  presets: [{ label: "pre", values: { mode: "pre" } }, { label: "post", values: { mode: "post" } }, { label: "level", values: { mode: "level" } }, { label: "lopsided", values: { tree: "[1, 2, 3, 4, null, null, 5, null, 6]" } }],
  code: (inp) => {
    const m = inp.mode.trim();
    if (m === "level") return ["queue = [root]", "while queue not empty:", "  size = len(queue)          // nodes on this level", "  repeat size times:", "    node = queue.popFront(); visit(node)", "    push node.left / node.right if not null", "  // one level finished"];
    const lines = ["function dfs(node):", "  if node == null: return"];
    if (m === "pre") lines.push("  visit(node)        // PRE", "  dfs(node.left)", "  dfs(node.right)");
    else if (m === "post") lines.push("  dfs(node.left)", "  dfs(node.right)", "  visit(node)        // POST");
    else lines.push("  dfs(node.left)", "  visit(node)        // IN", "  dfs(node.right)");
    return lines;
  },
  validate: ({ mode, tree }) => {
    if (!["pre", "in", "post", "level"].includes(mode.trim())) return "mode must be pre, in, post or level";
    const a = V.parseTreeArray(tree);
    if (a.some((x) => x != null && Number.isNaN(x))) return "tree: numbers or null";
    if (a.filter((x) => x != null).length > 15) return "Use at most 15 nodes";
  },
  run({ mode, tree }, S) {
    const m = mode.trim();
    const root = V.treeFromArray(V.parseTreeArray(tree));
    const out = [], visited = new Set(), onStack = new Set();
    let cur = null;
    const style = (n) => ({ cls: n.id === cur ? "cur" : visited.has(n.id) ? "ok" : onStack.has(n.id) ? "win" : "" , note: visited.has(n.id) ? out.indexOf(n.val) + 1 : null });
    const stack = [];
    const extra = () => m === "level" ? [] : [{ type: "stack", label: "call stack", values: stack.slice() }];
    const snap = (q) => [{ type: "row", panels: [{ type: "tree", label: "tree (numbers = visit order)", root: V.treeView(root, style), binary: true }, ...extra(), ...(q ? [{ type: "queue", label: "queue", values: q }] : [])] },
      { type: "array", label: "output", values: out, cls: { [out.length - 1]: "ok" } }];
    if (!root) { S.step(1, "Empty tree.", snap()); return; }
    if (m === "level") {
      const q = [root];
      S.step(1, "Start with the root in the queue.", snap(q.map((n) => n.val)));
      let level = 0;
      while (q.length) {
        const size = q.length;
        S.step(3, `Level ${level}: the queue holds exactly this level's ${size} node(s).`, snap(q.map((n) => n.val)));
        for (let k = 0; k < size; k++) {
          const n = q.shift();
          cur = n.id; out.push(n.val); visited.add(n.id);
          S.step(5, `Pop ${n.val} and visit it.`, snap(q.map((x) => x.val)));
          if (n.left) q.push(n.left);
          if (n.right) q.push(n.right);
          S.step(6, `Enqueue its children${n.left || n.right ? ": " + [n.left, n.right].filter(Boolean).map((x) => x.val).join(", ") : " (none)"}.`, snap(q.map((x) => x.val)));
        }
        cur = null; level++;
        S.step(7, `Level done.`, snap(q.map((x) => x.val)));
      }
      S.step(2, `Queue empty. Level order: <b>[${out.join(", ")}]</b>.`, snap([]));
      return;
    }
    const L = { pre: [3, 4, 5], in: [3, 4, 5], post: [3, 4, 5] }[m];
    const visitLine = m === "pre" ? 3 : m === "in" ? 4 : 5;
    const leftLine = m === "pre" ? 4 : 3, rightLine = m === "pre" ? 5 : m === "in" ? 5 : 4;
    void L;
    function dfs(n) {
      if (!n) { S.step(2, "null child: return immediately.", snap()); return; }
      stack.push(`dfs(${n.val})`); onStack.add(n.id); cur = n.id;
      S.step(1, `Enter dfs(${n.val}).`, snap());
      const visit = () => { cur = n.id; out.push(n.val); visited.add(n.id); S.step(visitLine, `<b>Visit ${n.val}</b> (${m}-order).`, snap()); };
      if (m === "pre") visit();
      cur = n.id; S.step(leftLine, `Go left from ${n.val}.`, snap());
      dfs(n.left);
      cur = n.id;
      if (m === "in") visit();
      cur = n.id; S.step(rightLine, `Go right from ${n.val}.`, snap());
      dfs(n.right);
      cur = n.id;
      if (m === "post") visit();
      stack.pop(); onStack.delete(n.id);
      cur = null;
      S.step(m === "post" ? visitLine : rightLine, `dfs(${n.val}) returns.`, snap());
    }
    dfs(root);
    S.step(1, `Done. ${m}-order: <b>[${out.join(", ")}]</b>${m === "in" ? " (sorted if the tree is a BST!)" : ""}.`, snap());
  },
});
