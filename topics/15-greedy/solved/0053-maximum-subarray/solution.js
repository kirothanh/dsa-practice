/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function (nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
};

const test = require("node:test");
const assert = require("node:assert");
test("Maximum Subarray", () => {
  assert.strictEqual(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  assert.strictEqual(maxSubArray([1]), 1);
  assert.strictEqual(maxSubArray([5, 4, -1, 7, 8]), 23);
  assert.strictEqual(maxSubArray([-3, -1, -2]), -1);
});
