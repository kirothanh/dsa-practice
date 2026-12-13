/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
  nums.sort((a, b) => a - b); // numeric sort! default sort compares strings
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        res.push([nums[i], nums[l], nums[r]]);
        l++;
        while (l < r && nums[l] === nums[l - 1]) l++;
      }
    }
  }
  return res;
};

const test = require("node:test");
const assert = require("node:assert");
test("3Sum", () => {
  assert.deepStrictEqual(threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]]);
  assert.deepStrictEqual(threeSum([0, 1, 1]), []);
  assert.deepStrictEqual(threeSum([0, 0, 0, 0]), [[0, 0, 0]]);
  assert.deepStrictEqual(threeSum([-2, 0, 0, 2, 2]), [[-2, 0, 2]]);
});
