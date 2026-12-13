function TreeNode(val, left, right) { this.val = val ?? 0; this.left = left ?? null; this.right = right ?? null; }

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isValidBST = function (root) {
  const valid = (n, low, high) => {
    if (!n) return true;
    if (n.val <= low || n.val >= high) return false;
    return valid(n.left, low, n.val) && valid(n.right, n.val, high);
  };
  return valid(root, -Infinity, Infinity);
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
test("Validate Binary Search Tree", () => {
  assert.strictEqual(isValidBST(build([2, 1, 3])), true);
  assert.strictEqual(isValidBST(build([5, 1, 4, null, null, 3, 6])), false);
  assert.strictEqual(isValidBST(build([5, 4, 6, null, null, 3, 7])), false);
  assert.strictEqual(isValidBST(build([2, 2, 2])), false);
  assert.strictEqual(isValidBST(build([2147483647])), true);
});
