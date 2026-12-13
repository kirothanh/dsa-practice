/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
  return nums.reduce((x, n) => x ^ n, 0);
};

const test = require("node:test");
const assert = require("node:assert");
test("Single Number", () => {
  assert.strictEqual(singleNumber([2, 2, 1]), 1);
  assert.strictEqual(singleNumber([4, 1, 2, 1, 2]), 4);
  assert.strictEqual(singleNumber([1]), 1);
  assert.strictEqual(singleNumber([-3, 7, 7]), -3);
});
