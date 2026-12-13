/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
var longestCommonSubsequence = function (a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[m][n];
};

const test = require("node:test");
const assert = require("node:assert");
test("Longest Common Subsequence", () => {
  assert.strictEqual(longestCommonSubsequence("abcde", "ace"), 3);
  assert.strictEqual(longestCommonSubsequence("abc", "abc"), 3);
  assert.strictEqual(longestCommonSubsequence("abc", "def"), 0);
  assert.strictEqual(longestCommonSubsequence("ezupkr", "ubmrapg"), 2);
});
