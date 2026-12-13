/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function (intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [];
  for (const [s, e] of intervals) {
    const last = res[res.length - 1];
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else res.push([s, e]);
  }
  return res;
};

const test = require("node:test");
const assert = require("node:assert");
test("Merge Intervals", () => {
  assert.deepStrictEqual(merge([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
  assert.deepStrictEqual(merge([[1, 4], [4, 5]]), [[1, 5]]);
  assert.deepStrictEqual(merge([[1, 10], [2, 3], [4, 5]]), [[1, 10]]);
  assert.deepStrictEqual(merge([[4, 7], [1, 4]]), [[1, 7]]);
});
