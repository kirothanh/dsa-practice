function TreeNode(val, left, right) { this.val = val ?? 0; this.left = left ?? null; this.right = right ?? null; }

/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var levelOrder = function (root) {
  const res = [];
  if (!root) return res;
  let level = [root];                 // JS: build the next level as a new array (no O(n) shift)
  while (level.length) {
    res.push(level.map((n) => n.val));
    const next = [];
    for (const n of level) {
      if (n.left) next.push(n.left);
      if (n.right) next.push(n.right);
    }
    level = next;
  }
  return res;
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
test("Binary Tree Level Order Traversal", () => {
  assert.deepStrictEqual(levelOrder(build([3, 9, 20, null, null, 15, 7])), [[3], [9, 20], [15, 7]]);
  assert.deepStrictEqual(levelOrder(build([1])), [[1]]);
  assert.deepStrictEqual(levelOrder(build([])), []);
  assert.deepStrictEqual(levelOrder(build([1, 2, 3, 4, null, null, 5])), [[1], [2, 3], [4, 5]]);
});
