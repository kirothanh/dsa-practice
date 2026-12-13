/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function (m, n) {
  const row = new Array(n).fill(1);
  for (let r = 1; r < m; r++)
    for (let c = 1; c < n; c++) row[c] += row[c - 1];
  return row[n - 1];
};

const test = require("node:test");
const assert = require("node:assert");
test("Unique Paths", () => {
  assert.strictEqual(uniquePaths(3, 7), 28);
  assert.strictEqual(uniquePaths(3, 2), 3);
  assert.strictEqual(uniquePaths(1, 1), 1);
  assert.strictEqual(uniquePaths(10, 10), 48620);
});
