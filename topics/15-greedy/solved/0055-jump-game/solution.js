/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function (nums) {
  let far = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > far) return false;
    far = Math.max(far, i + nums[i]);
  }
  return true;
};

const test = require("node:test");
const assert = require("node:assert");
test("Jump Game", () => {
  assert.strictEqual(canJump([2, 3, 1, 1, 4]), true);
  assert.strictEqual(canJump([3, 2, 1, 0, 4]), false);
  assert.strictEqual(canJump([0]), true);
  assert.strictEqual(canJump([0, 1]), false);
  assert.strictEqual(canJump([2, 0, 0]), true);
});
