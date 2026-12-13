/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsets = function (nums) {
  const res = [], path = [];
  const dfs = (i) => {
    if (i === nums.length) { res.push([...path]); return; }
    path.push(nums[i]);
    dfs(i + 1);
    path.pop();
    dfs(i + 1);
  };
  dfs(0);
  return res;
};

const test = require("node:test");
const assert = require("node:assert");
const norm = (r) => r.map((s) => [...s].sort((a, b) => a - b).join(",")).sort();
test("Subsets", () => {
  assert.deepStrictEqual(norm(subsets([1, 2, 3])), norm([[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]));
  assert.deepStrictEqual(norm(subsets([0])), norm([[], [0]]));
  assert.strictEqual(subsets([1, 2, 3, 4, 5]).length, 32);
});
