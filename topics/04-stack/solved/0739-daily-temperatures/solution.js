/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function (temps) {
  const ans = new Array(temps.length).fill(0);
  const st = [];
  for (let i = 0; i < temps.length; i++) {
    while (st.length && temps[i] > temps[st[st.length - 1]]) {
      const j = st.pop();
      ans[j] = i - j;
    }
    st.push(i);
  }
  return ans;
};

const test = require("node:test");
const assert = require("node:assert");
test("Daily Temperatures", () => {
  assert.deepStrictEqual(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
  assert.deepStrictEqual(dailyTemperatures([30, 40, 50, 60]), [1, 1, 1, 0]);
  assert.deepStrictEqual(dailyTemperatures([30, 60, 90]), [1, 1, 0]);
  assert.deepStrictEqual(dailyTemperatures([50, 50, 50]), [0, 0, 0]);
});
