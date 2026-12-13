/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function (candidates, target) {
  candidates.sort((a, b) => a - b);
  const res = [], path = [];
  const dfs = (start, rem) => {
    if (rem === 0) { res.push([...path]); return; }
    for (let j = start; j < candidates.length; j++) {
      if (candidates[j] > rem) break;
      path.push(candidates[j]);
      dfs(j, rem - candidates[j]);
      path.pop();
    }
  };
  dfs(0, target);
  return res;
};

const test = require("node:test");
const assert = require("node:assert");
test("Combination Sum", () => {
  assert.deepStrictEqual(combinationSum([2, 3, 6, 7], 7), [[2, 2, 3], [7]]);
  assert.deepStrictEqual(combinationSum([2, 3, 5], 8), [[2, 2, 2, 2], [2, 3, 3], [3, 5]]);
  assert.deepStrictEqual(combinationSum([2], 1), []);
});
