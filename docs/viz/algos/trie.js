V.register({
  id: "trie",
  title: "Trie: insert, search, startsWith",
  topic: "08-tries",
  intro: `<p>Each edge is one character; a path from the root spells a prefix. Words that share a prefix share nodes.
A node marked <b>★</b> ends a word. <code>insert</code>, <code>search</code> and <code>startsWith</code> all cost <b>O(length of the word)</b>, independent of how many words are stored.</p>
<p><code>search("app")</code> needs the ★ on the last node; <code>startsWith("app")</code> only needs the path to exist.</p>`,
  inputs: [
    { name: "words", label: "insert words", type: "strings", value: "apple, app, apt, bat, bath, ban", wide: true },
    { name: "search", label: "search words", type: "strings", value: "app, ba, bath" },
    { name: "prefix", label: "startsWith prefixes", type: "strings", value: "ba, cat" },
  ],
  code: [
    "insert(word):",
    "  node = root",
    "  for c in word:",
    "    if c not in node.children:",
    "      node.children[c] = new Node()",
    "    node = node.children[c]",
    "  node.isEnd = true",
    "search(word) / startsWith(prefix):",
    "  node = root",
    "  for c: if c missing: return false; node = child",
    "  search: return node.isEnd | startsWith: return true",
  ],
  validate: ({ words }) => (words.join("").length > 40 ? "Keep the total length of words under 40 characters" : undefined),
  run({ words, search, prefix }, S) {
    let uid = 0;
    const root = { id: uid++, ch: "", end: false, kids: new Map() };
    let hl = new Set(), mark = {};
    const view = (n) => ({ label: n.ch || "•", cls: mark[n.id] || (hl.has(n.id) ? "cur" : ""), note: n.end ? "★" : null, children: [...n.kids.values()].map(view) });
    const snap = (extra) => [{ type: "tree", label: "trie", root: view(root), gapX: 40, gapY: 54 }, { type: "vars", values: extra || {} }];
    S.step(2, "Empty trie: just the root.", snap());
    for (const w of words) {
      let n = root; hl = new Set([root.id]); mark = {};
      S.step(1, `insert("${w}")`, snap({ word: w }));
      for (const c of w) {
        if (!n.kids.has(c)) {
          n.kids.set(c, { id: uid++, ch: c, end: false, kids: new Map() });
          n = n.kids.get(c); hl.add(n.id); mark = { [n.id]: "path" };
          S.step(5, `'${c}' missing: create a node.`, snap({ word: w, char: c }));
        } else {
          n = n.kids.get(c); hl.add(n.id); mark = {};
          S.step(6, `'${c}' already exists: shared prefix, just follow it.`, snap({ word: w, char: c }));
        }
      }
      n.end = true; mark = { [n.id]: "ok" };
      S.step(7, `Mark the last node as the end of "${w}" (★).`, snap({ word: w }));
    }
    const walk = (w, isSearch) => {
      let n = root; hl = new Set([root.id]); mark = {};
      const kind = isSearch ? "search" : "startsWith";
      S.step(9, `${kind}("${w}")`, snap({ query: w }));
      for (const c of w) {
        if (!n.kids.has(c)) { mark = { [n.id]: "bad" }; S.step(10, `No child '${c}': ${kind}("${w}") = <b>false</b>.`, snap({ query: w, char: c })); return; }
        n = n.kids.get(c); hl.add(n.id);
        S.step(10, `Follow '${c}'.`, snap({ query: w, char: c }));
      }
      const ok = isSearch ? n.end : true;
      mark = { [n.id]: ok ? "ok" : "bad" };
      S.step(11, isSearch ? (n.end ? `Last node has ★: search("${w}") = <b>true</b>.` : `Path exists but the last node has no ★ ("${w}" is only a prefix): search = <b>false</b>.`) : `Path exists: startsWith("${w}") = <b>true</b>.`, snap({ query: w }));
    };
    for (const w of search) walk(w, true);
    for (const w of prefix) walk(w, false);
    hl = new Set(); mark = {};
    S.step(11, `Done. ${uid} nodes store ${words.length} words.`, snap());
  },
});
