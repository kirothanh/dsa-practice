import unittest


class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for c in word:
            cur = cur.children.setdefault(c, TrieNode())
        cur.is_end = True

    def _walk(self, s):
        cur = self.root
        for c in s:
            cur = cur.children.get(c)
            if cur is None:
                return None
        return cur

    def search(self, word: str) -> bool:
        n = self._walk(word)
        return n is not None and n.is_end

    def startsWith(self, prefix: str) -> bool:
        return self._walk(prefix) is not None


class Test(unittest.TestCase):
    def test(self):
        t = Trie()
        t.insert("apple")
        self.assertTrue(t.search("apple"))
        self.assertFalse(t.search("app"))
        self.assertTrue(t.startsWith("app"))
        t.insert("app")
        self.assertTrue(t.search("app"))
        self.assertFalse(t.startsWith("b"))


if __name__ == "__main__":
    unittest.main()
