/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function (s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) ?? 0) + 1);
  const win = new Map(), required = need.size;
  let have = 0, l = 0, bestL = 0, bestLen = Infinity;
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    win.set(c, (win.get(c) ?? 0) + 1);
    if (need.has(c) && win.get(c) === need.get(c)) have++;
    while (have === required) {
      if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
      const d = s[l++];
      win.set(d, win.get(d) - 1);
      if (need.has(d) && win.get(d) < need.get(d)) have--;
    }
  }
  return bestLen === Infinity ? "" : s.slice(bestL, bestL + bestLen);
};

const test = require("node:test");
const assert = require("node:assert");
test("Minimum Window Substring", () => {
  assert.strictEqual(minWindow("ADOBECODEBANC", "ABC"), "BANC");
  assert.strictEqual(minWindow("a", "a"), "a");
  assert.strictEqual(minWindow("a", "aa"), "");
  assert.strictEqual(minWindow("aa", "aa"), "aa");
  assert.strictEqual(minWindow("ab", "b"), "b");
});
