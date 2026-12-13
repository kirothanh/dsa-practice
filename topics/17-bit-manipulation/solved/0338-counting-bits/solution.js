/**
 * @param {number} n
 * @return {number[]}
 */
var countBits = function (n) {
  const bits = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) bits[i] = bits[i >> 1] + (i & 1);
  return bits;
};

const test = require("node:test");
const assert = require("node:assert");
test("Counting Bits", () => {
  assert.deepStrictEqual(countBits(2), [0, 1, 1]);
  assert.deepStrictEqual(countBits(5), [0, 1, 1, 2, 1, 2]);
  assert.deepStrictEqual(countBits(0), [0]);
  const big = countBits(1000);
  for (let i = 0; i <= 1000; i++) assert.strictEqual(big[i], i.toString(2).split("1").length - 1);
});
