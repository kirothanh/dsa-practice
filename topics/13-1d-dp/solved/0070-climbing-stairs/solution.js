/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
  let prev2 = 1, prev1 = 1;
  for (let i = 2; i <= n; i++) [prev2, prev1] = [prev1, prev1 + prev2];
  return prev1;
};

// memoized version, for comparison
const climbMemo = (n, memo = new Map()) => {
  if (n <= 1) return 1;
  if (!memo.has(n)) memo.set(n, climbMemo(n - 1, memo) + climbMemo(n - 2, memo));
  return memo.get(n);
};

const test = require("node:test");
const assert = require("node:assert");
test("Climbing Stairs", () => {
  for (const [n, want] of [[1, 1], [2, 2], [3, 3], [5, 8], [10, 89], [45, 1836311903]]) {
    assert.strictEqual(climbStairs(n), want);
    assert.strictEqual(climbMemo(n), want);
  }
});
