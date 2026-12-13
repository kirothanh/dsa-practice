V.register({
  id: "validate-bst",
  title: "Validate BST with (low, high) bounds",
  topic: "07-trees",
  intro: `<p>A BST needs <b>every</b> node in the left subtree to be smaller than the root, not just the direct child.
Pass an allowed open interval <code>(lo, hi)</code> down the tree: going left tightens <code>hi</code> to the parent's value, going right tightens <code>lo</code>.
Try the preset "tricky": every parent/child pair looks fine, yet the tree is not a BST.</p>`,
  inputs: [{ name: "tree", label: "tree (level order)", type: "string", value: "[8, 4, 12, 2, 6, 10, 14]", wide: true }],
  presets: [{ label: "tricky", values: { tree: "[5, 4, 6, null, null, 3, 7]" } }, { label: "invalid", values: { tree: "[5, 1, 4, null, null, 3, 6]" } }],
  code: [
    "function valid(node, lo, hi):",
    "  if node == null: return true",
    "  if not (lo < node.val < hi): return false",
    "  return valid(node.left, lo, node.val)",
    "     and valid(node.right, node.val, hi)",
    "valid(root, -inf, +inf)",
  ],
  validate: ({ tree }) => (V.parseTreeArray(tree).filter((x) => x != null).length > 15 ? "Use at most 15 nodes" : undefined),
  run({ tree }, S) {
    const root = V.treeFromArray(V.parseTreeArray(tree));
    const bounds = {}, state = {};
    let cur = null;
    const f = (x) => (x === -Infinity ? "-∞" : x === Infinity ? "∞" : x);
    const style = (n) => ({ cls: n.id === cur ? "cur" : state[n.id] || "", under: bounds[n.id] ? `(${f(bounds[n.id][0])}, ${f(bounds[n.id][1])})` : null });
    const snap = () => [{ type: "tree", label: "tree with allowed (lo, hi) under each node", root: V.treeView(root, style), binary: true, gapX: 70, gapY: 80 }];
    S.step(6, "Root may be anything: (-∞, ∞).", snap());
    function valid(n, lo, hi) {
      if (!n) return true;
      cur = n.id; bounds[n.id] = [lo, hi];
      S.step(1, `Check node ${n.val} with allowed range (${f(lo)}, ${f(hi)}).`, snap());
      if (!(lo < n.val && n.val < hi)) {
        state[n.id] = "bad";
        S.step(3, `${n.val} is NOT inside (${f(lo)}, ${f(hi)}). <b>Not a valid BST.</b>`, snap());
        return false;
      }
      state[n.id] = "win";
      S.step(3, `${n.val} fits. Left children must be < ${n.val}, right children > ${n.val}.`, snap());
      if (!valid(n.left, lo, n.val)) return false;
      cur = n.id;
      S.step(5, `Left subtree of ${n.val} OK; check the right subtree with range (${n.val}, ${f(hi)}).`, snap());
      if (!valid(n.right, n.val, hi)) return false;
      state[n.id] = "ok"; cur = null;
      S.step(4, `Subtree rooted at ${n.val} is a valid BST.`, snap());
      return true;
    }
    if (valid(root, -Infinity, Infinity)) { cur = null; S.step(6, "Every node respected its bounds: <b>valid BST</b>.", snap()); }
  },
});
