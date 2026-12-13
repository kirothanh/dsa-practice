class Trie {
  constructor() { this.root = { children: {}, isEnd: false }; }

  insert(word) {
    let cur = this.root;
    for (const c of word) {
      cur.children[c] ??= { children: {}, isEnd: false };
      cur = cur.children[c];
    }
    cur.isEnd = true;
  }

  #walk(s) {
    let cur = this.root;
    for (const c of s) {
      cur = cur.children[c];
      if (!cur) return null;
    }
    return cur;
  }

  search(word) { const n = this.#walk(word); return n !== null && n.isEnd; }

  startsWith(prefix) { return this.#walk(prefix) !== null; }
}

const test = require("node:test");
const assert = require("node:assert");
test("Implement Trie", () => {
  const t = new Trie();
  t.insert("apple");
  assert.strictEqual(t.search("apple"), true);
  assert.strictEqual(t.search("app"), false);
  assert.strictEqual(t.startsWith("app"), true);
  t.insert("app");
  assert.strictEqual(t.search("app"), true);
  assert.strictEqual(t.startsWith("b"), false);
});
