from collections import Counter, defaultdict
import unittest


class Solution:
    def minWindow(self, s: str, t: str) -> str:
        need = Counter(t)
        win = defaultdict(int)
        required, have = len(need), 0
        l, best = 0, (float("inf"), 0)
        for r, c in enumerate(s):
            win[c] += 1
            if c in need and win[c] == need[c]:
                have += 1
            while have == required:
                best = min(best, (r - l + 1, l))
                d = s[l]
                win[d] -= 1
                if d in need and win[d] < need[d]:
                    have -= 1
                l += 1
        length, start = best
        return "" if length == float("inf") else s[start:start + length]


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.minWindow("ADOBECODEBANC", "ABC"), "BANC")
        self.assertEqual(s.minWindow("a", "a"), "a")
        self.assertEqual(s.minWindow("a", "aa"), "")
        self.assertEqual(s.minWindow("aa", "aa"), "aa")
        self.assertEqual(s.minWindow("ab", "b"), "b")


if __name__ == "__main__":
    unittest.main()
