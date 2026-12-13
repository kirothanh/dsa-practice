/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
  let l = 0, r = height.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, (r - l) * Math.min(height[l], height[r]));
    if (height[l] < height[r]) l++;
    else r--;
  }
  return best;
};

const test = require("node:test");
const assert = require("node:assert");
test("Container With Most Water", () => {
  assert.strictEqual(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
  assert.strictEqual(maxArea([1, 1]), 1);
  assert.strictEqual(maxArea([4, 3, 2, 1, 4]), 16);
  assert.strictEqual(maxArea([1, 2, 1]), 2);
});
