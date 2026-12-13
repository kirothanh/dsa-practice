class WordDictionary {
  constructor() { this.root = { children: {}, isEnd: false }; }

  addWord(word) {
    let cur = this.root;
    for (const c of word) cur = cur.children[c] ??= { children: {}, isEnd: false };
    cur.isEnd = true;
  }

  search(word) {
    const dfs = (i, node) => {
      if (i === word.length) return node.isEnd;
      const c = word[i];
      if (c === ".") return Object.values(node.children).some((child) => dfs(i + 1, child));
      const child = node.children[c];
      return child !== undefined && dfs(i + 1, child);
    };
    return dfs(0, this.root);
  }
}

const test = require("node:test");
const assert = require("node:assert");
test("Add and Search Words", () => {
  const d = new WordDictionary();
  for (const w of ["bad", "dad", "mad"]) d.addWord(w);
  for (const [w, want] of [["pad", false], ["bad", true], [".ad", true], ["b..", true], ["...", true], ["....", false], ["ba", false]])
    assert.strictEqual(d.search(w), want, w);
});
