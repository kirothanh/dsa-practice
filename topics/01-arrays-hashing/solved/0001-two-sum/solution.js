/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
};

// ---------------------------------------------------------------- tests: node solution.js
const test = require("node:test");
const assert = require("node:assert");
test("Two Sum", () => {
  assert.deepStrictEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepStrictEqual(twoSum([3, 2, 4], 6), [1, 2]);
  assert.deepStrictEqual(twoSum([3, 3], 6), [0, 1]);
  assert.deepStrictEqual(twoSum([-3, 4, 3, 90], 0), [0, 2]);
});
