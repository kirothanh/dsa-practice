# 8 · Tries (Prefix Trees)

[Roadmap](../../README.md) · ← [Trees](../07-trees/README.md) · next → [Heap / Priority Queue](../09-heap/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Trie insert / search / startsWith](https://kirothanh.github.io/dsa-practice/viz.html?id=trie)

**Big idea:** store strings **character by character along tree paths**, so words that share a prefix share nodes.
Every prefix question ("does any word start with…", "is this a word", "autocomplete") costs **O(length of the query)**, no matter how many words are stored.

---

## 1. Picture

Words: `app`, `apple`, `apt`, `bat`, `bath`, `ban`
```text
                 (root)
               /        \
              a          b
              |          |
              p          a
            /   \      /   \
          p★     t★   t★    n★
          |            |
          l            h★
          |
          e★          ★ = isEnd (a word ends here)
```
* `search("app")` → path a-p-p exists **and** the last node has ★ → true.
* `search("ap")` → path exists but no ★ → false.
* `startsWith("ap")` → path exists → true.

▶ [Build this trie step by step](https://kirothanh.github.io/dsa-practice/viz.html?id=trie)

## 2. Implementation

```java
class Trie {
    private static class Node {
        Node[] next = new Node[26];   // or Map<Character, Node> for big alphabets
        boolean end;
    }
    private final Node root = new Node();

    public void insert(String w) {
        Node n = root;
        for (char c : w.toCharArray()) {
            int i = c - 'a';
            if (n.next[i] == null) n.next[i] = new Node();
            n = n.next[i];
        }
        n.end = true;
    }
    private Node walk(String s) {
        Node n = root;
        for (char c : s.toCharArray()) {
            n = n.next[c - 'a'];
            if (n == null) return null;
        }
        return n;
    }
    public boolean search(String w)      { Node n = walk(w); return n != null && n.end; }
    public boolean startsWith(String p)  { return walk(p) != null; }
}
```
<details><summary>JavaScript / Python</summary>

```js
class Trie {
  constructor() { this.root = { next: {}, end: false }; }
  insert(w) {
    let n = this.root;
    for (const c of w) n = n.next[c] ??= { next: {}, end: false };
    n.end = true;
  }
  walk(s) { let n = this.root; for (const c of s) { n = n.next[c]; if (!n) return null; } return n; }
  search(w) { const n = this.walk(w); return !!n && n.end; }
  startsWith(p) { return this.walk(p) !== null; }
}
```
```python
class Trie:
    def __init__(self):
        self.root = {}                 # dict of char -> child dict; '$' marks the end
    def insert(self, w):
        n = self.root
        for c in w:
            n = n.setdefault(c, {})
        n['$'] = True
    def _walk(self, s):
        n = self.root
        for c in s:
            if c not in n: return None
            n = n[c]
        return n
    def search(self, w): n = self._walk(w); return n is not None and '$' in n
    def startsWith(self, p): return self._walk(p) is not None
```
</details>

| Operation | Time | Notes |
|---|---|---|
| insert / search / startsWith | O(L) | L = word length |
| space | O(total characters) | `Node[26]` per node is fast but memory-hungry; a map is smaller for sparse alphabets |

## 3. Patterns built on a trie

### Wildcard search (`.` matches any letter)
A normal letter follows one child; `.` must **try every child** → DFS on the trie (Design Add and Search Words).

### Trie + grid backtracking (Word Search II)
Searching each word separately repeats work. Insert all words into a trie, then DFS the board **following trie edges**.
A cell whose letter isn't a child of the current trie node is pruned immediately. Store the full word at its end node and clear it after finding it (no duplicates).

### Prefix replacement / autocomplete
Walk the trie with the query and stop at the first `end` node (Replace Words), or keep the top-3 suggestions at each node (Search Suggestions).

### Binary trie (bits)
Insert numbers bit by bit from the highest bit. To maximize XOR with `x`, greedily walk toward the **opposite** bit at each level (Maximum XOR of Two Numbers).

## 4. How to recognize it
* Many words + prefix queries, autocomplete, "starts with".
* Searching many words in the same grid/text at once.
* Wildcard pattern search over a dictionary.
* Maximizing XOR → binary trie.

## 5. Pitfalls
* Forgetting the `end` flag: `"app"` would be "found" just because `"apple"` exists.
* `c - 'a'` assumes lowercase a–z; check the constraints.
* Python dict-tries: don't use a character that could appear in words (like `'$'` when words contain `$`) as the end marker.

## 6. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| children array | `Node[] next = new Node[26]` | `next = {}` (object) or `new Array(26)` | `{}` dict |
| child index | `c - 'a'` | `c.charCodeAt(0) - 97` | `ord(c) - 97` |
| create if missing | `if (n.next[i] == null) n.next[i] = new Node();` | `n.next[c] ??= newNode()` | `n.setdefault(c, {})` |
| iterate children | `for (Node ch : n.next) if (ch != null)` | `for (const [c, ch] of Object.entries(n.next))` | `for c, ch in n.items()` |

## 7. Study order
**Implement Trie** → **Design Add and Search Words** → Replace Words → Longest Word in Dictionary → Search Suggestions System → Word Search II → Maximum XOR.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 208 | [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) | 🟡 Medium | ⭐ | [💡](HINTS.md#208) | [stub](practice/0208-implement-trie-prefix-tree/) | [✅ Java · JS · Python](solved/0208-implement-trie-prefix-tree/) |
| 211 | [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) | 🟡 Medium | ⭐ | [💡](HINTS.md#211) | [stub](practice/0211-design-add-and-search-words-data-structure/) | [✅ Java · JS · Python](solved/0211-design-add-and-search-words-data-structure/) |
| 212 | [Word Search II](https://leetcode.com/problems/word-search-ii/) | 🔴 Hard | ⭐ | [💡](HINTS.md#212) | [stub](practice/0212-word-search-ii/) |  |
| 720 | [Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/) | 🟡 Medium | ➕ | [💡](HINTS.md#720) | [stub](practice/0720-longest-word-in-dictionary/) |  |
| 648 | [Replace Words](https://leetcode.com/problems/replace-words/) | 🟡 Medium | ➕ | [💡](HINTS.md#648) | [stub](practice/0648-replace-words/) |  |
| 1268 | [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/) | 🟡 Medium | ➕ | [💡](HINTS.md#1268) | [stub](practice/1268-search-suggestions-system/) |  |
| 677 | [Map Sum Pairs](https://leetcode.com/problems/map-sum-pairs/) | 🟡 Medium | 🎁 | [💡](HINTS.md#677) | [stub](practice/0677-map-sum-pairs/) |  |
| 421 | [Maximum XOR of Two Numbers in an Array](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/) | 🟡 Medium | 🎁 | [💡](HINTS.md#421) | [stub](practice/0421-maximum-xor-of-two-numbers-in-an-array/) |  |

**8 problems**: ⭐ NeetCode 150 (3) · ➕ core extra (3) · 🎁 bonus (2). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
