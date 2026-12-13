function TreeNode(val, left, right) { this.val = val ?? 0; this.left = left ?? null; this.right = right ?? null; }

/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxDepth = function (root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
};

// ---------------------------------------------------------------- tests
const build = (a) => {
  if (!a.length || a[0] == null) return null;
  const root = new TreeNode(a[0]), q = [root];
  let h = 0;
  for (let i = 1; i < a.length; i += 2) {
    const n = q[h++];
    if (a[i] != null) q.push((n.left = new TreeNode(a[i])));
    if (i + 1 < a.length && a[i + 1] != null) q.push((n.right = new TreeNode(a[i + 1])));
  }
  return root;
};
const test = require("node:test");
const assert = require("node:assert");
test("Maximum Depth of Binary Tree", () => {
  assert.strictEqual(maxDepth(build([3, 9, 20, null, null, 15, 7])), 3);
  assert.strictEqual(maxDepth(build([1, null, 2])), 2);
  assert.strictEqual(maxDepth(build([])), 0);
  assert.strictEqual(maxDepth(build([1, 2, null, 3, null, 4])), 4);
});
