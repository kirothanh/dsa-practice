import unittest


class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class WordDictionary:
    def __init__(self):
        self.root = TrieNode()

    def addWord(self, word: str) -> None:
        cur = self.root
        for c in word:
            cur = cur.children.setdefault(c, TrieNode())
        cur.is_end = True

    def search(self, word: str) -> bool:
        def dfs(i, node):
            if i == len(word):
                return node.is_end
            c = word[i]
            if c == ".":
                return any(dfs(i + 1, child) for child in node.children.values())
            child = node.children.get(c)
            return child is not None and dfs(i + 1, child)

        return dfs(0, self.root)


class Test(unittest.TestCase):
    def test(self):
        d = WordDictionary()
        for w in ["bad", "dad", "mad"]:
            d.addWord(w)
        for w, want in [("pad", False), ("bad", True), (".ad", True), ("b..", True), ("...", True), ("....", False), ("ba", False)]:
            self.assertEqual(d.search(w), want, w)


if __name__ == "__main__":
    unittest.main()
