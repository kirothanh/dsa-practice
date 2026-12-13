/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function (strs) {
  const groups = new Map();
  for (const w of strs) {
    const cnt = new Array(26).fill(0);
    for (let i = 0; i < w.length; i++) cnt[w.charCodeAt(i) - 97]++;
    const key = cnt.join("#");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
};

// ---------------------------------------------------------------- tests
const test = require("node:test");
const assert = require("node:assert");
const norm = (g) => g.map((x) => [...x].sort().join(",")).sort();
test("Group Anagrams", () => {
  assert.deepStrictEqual(norm(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])), ["ate,eat,tea", "bat", "nat,tan"]);
  assert.deepStrictEqual(norm(groupAnagrams([""])), [""]);
  assert.deepStrictEqual(norm(groupAnagrams(["a"])), ["a"]);
});
