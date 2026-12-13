/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1; // integer midpoint (safe: lengths < 2^30)
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
};

const test = require("node:test");
const assert = require("node:assert");
test("Binary Search", () => {
  assert.strictEqual(search([-1, 0, 3, 5, 9, 12], 9), 4);
  assert.strictEqual(search([-1, 0, 3, 5, 9, 12], 2), -1);
  assert.strictEqual(search([5], 5), 0);
  assert.strictEqual(search([5], -5), -1);
  assert.strictEqual(search([1, 2], 2), 1);
});
