/**
 * @param {number[][]} intervals
 * @return {number}
 */
var eraseOverlapIntervals = function (intervals) {
  intervals.sort((a, b) => a[1] - b[1]);
  let removed = 0, end = -Infinity;
  for (const [s, e] of intervals) {
    if (s >= end) end = e;
    else removed++;
  }
  return removed;
};

const test = require("node:test");
const assert = require("node:assert");
test("Non-overlapping Intervals", () => {
  assert.strictEqual(eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]), 1);
  assert.strictEqual(eraseOverlapIntervals([[1, 2], [1, 2], [1, 2]]), 2);
  assert.strictEqual(eraseOverlapIntervals([[1, 2], [2, 3]]), 0);
  assert.strictEqual(eraseOverlapIntervals([[1, 100], [2, 3], [4, 5]]), 1);
});
