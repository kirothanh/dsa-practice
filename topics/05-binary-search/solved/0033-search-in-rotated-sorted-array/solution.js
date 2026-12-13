/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
};

const test = require("node:test");
const assert = require("node:assert");
test("Search in Rotated Sorted Array", () => {
  assert.strictEqual(search([4, 5, 6, 7, 0, 1, 2], 0), 4);
  assert.strictEqual(search([4, 5, 6, 7, 0, 1, 2], 3), -1);
  assert.strictEqual(search([1], 0), -1);
  assert.strictEqual(search([3, 1], 1), 1);
  assert.strictEqual(search([5, 1, 3], 5), 0);
  assert.strictEqual(search([1, 2, 3, 4, 5], 4), 3);
});
