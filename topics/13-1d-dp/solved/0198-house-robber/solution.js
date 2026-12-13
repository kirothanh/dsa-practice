/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  let prev2 = 0, prev1 = 0;
  for (const x of nums) [prev2, prev1] = [prev1, Math.max(prev1, prev2 + x)];
  return prev1;
};

const test = require("node:test");
const assert = require("node:assert");
test("House Robber", () => {
  assert.strictEqual(rob([1, 2, 3, 1]), 4);
  assert.strictEqual(rob([2, 7, 9, 3, 1]), 12);
  assert.strictEqual(rob([5]), 5);
  assert.strictEqual(rob([2, 1, 1, 2]), 4);
});
