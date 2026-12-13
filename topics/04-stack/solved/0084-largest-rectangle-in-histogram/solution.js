/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function (heights) {
  const n = heights.length, st = [];
  let best = 0;
  for (let i = 0; i <= n; i++) {
    const h = i === n ? 0 : heights[i];
    while (st.length && h < heights[st[st.length - 1]]) {
      const height = heights[st.pop()];
      const left = st.length ? st[st.length - 1] : -1;
      best = Math.max(best, height * (i - left - 1));
    }
    st.push(i);
  }
  return best;
};

const test = require("node:test");
const assert = require("node:assert");
test("Largest Rectangle in Histogram", () => {
  assert.strictEqual(largestRectangleArea([2, 1, 5, 6, 2, 3]), 10);
  assert.strictEqual(largestRectangleArea([2, 4]), 4);
  assert.strictEqual(largestRectangleArea([1, 1, 1, 1]), 4);
  assert.strictEqual(largestRectangleArea([6, 2, 5, 4, 5, 1, 6]), 12);
  assert.strictEqual(largestRectangleArea([5]), 5);
});
