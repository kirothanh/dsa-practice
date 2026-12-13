/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function (coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++)
    for (const c of coins) if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;
  return dp[amount] === Infinity ? -1 : dp[amount];
};

const test = require("node:test");
const assert = require("node:assert");
test("Coin Change", () => {
  assert.strictEqual(coinChange([1, 2, 5], 11), 3);
  assert.strictEqual(coinChange([2], 3), -1);
  assert.strictEqual(coinChange([1], 0), 0);
  assert.strictEqual(coinChange([1, 3, 4], 6), 2);
  assert.strictEqual(coinChange([186, 419, 83, 408], 6249), 20);
});
