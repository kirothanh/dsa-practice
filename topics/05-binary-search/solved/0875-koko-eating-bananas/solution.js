/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function (piles, h) {
  let lo = 1, hi = Math.max(...piles);
  const hours = (k) => piles.reduce((t, p) => t + Math.ceil(p / k), 0);
  while (lo < hi) {
    const k = Math.floor((lo + hi) / 2);
    if (hours(k) <= h) hi = k;
    else lo = k + 1;
  }
  return lo;
};

const test = require("node:test");
const assert = require("node:assert");
test("Koko Eating Bananas", () => {
  assert.strictEqual(minEatingSpeed([3, 6, 7, 11], 8), 4);
  assert.strictEqual(minEatingSpeed([30, 11, 23, 4, 20], 5), 30);
  assert.strictEqual(minEatingSpeed([30, 11, 23, 4, 20], 6), 23);
  assert.strictEqual(minEatingSpeed([1000000000], 2), 500000000);
});
