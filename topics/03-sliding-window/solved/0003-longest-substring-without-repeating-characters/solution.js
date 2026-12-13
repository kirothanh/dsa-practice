/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  const last = new Map();
  let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    if (last.has(c) && last.get(c) >= l) l = last.get(c) + 1;
    last.set(c, r);
    best = Math.max(best, r - l + 1);
  }
  return best;
};

const test = require("node:test");
const assert = require("node:assert");
test("Longest Substring Without Repeating Characters", () => {
  assert.strictEqual(lengthOfLongestSubstring("abcabcbb"), 3);
  assert.strictEqual(lengthOfLongestSubstring("bbbbb"), 1);
  assert.strictEqual(lengthOfLongestSubstring("pwwkew"), 3);
  assert.strictEqual(lengthOfLongestSubstring(""), 0);
  assert.strictEqual(lengthOfLongestSubstring("dvdf"), 3);
  assert.strictEqual(lengthOfLongestSubstring("abba"), 2);
});
