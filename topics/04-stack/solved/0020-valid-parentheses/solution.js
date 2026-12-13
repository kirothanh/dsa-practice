/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const pair = { "(": ")", "[": "]", "{": "}" };
  const st = [];
  for (const c of s) {
    if (c in pair) st.push(pair[c]);
    else if (st.pop() !== c) return false; // pop() on empty array → undefined
  }
  return st.length === 0;
};

const test = require("node:test");
const assert = require("node:assert");
test("Valid Parentheses", () => {
  for (const [s, want] of [["()", true], ["()[]{}", true], ["(]", false], ["{[()]}", true], ["((", false], ["]", false], ["([)]", false]])
    assert.strictEqual(isValid(s), want, s);
});
