import unittest


class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last = {}
        l = best = 0
        for r, c in enumerate(s):
            if c in last and last[c] >= l:
                l = last[c] + 1
            last[c] = r
            best = max(best, r - l + 1)
        return best


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        for inp, want in [("abcabcbb", 3), ("bbbbb", 1), ("pwwkew", 3), ("", 0), ("dvdf", 3), ("abba", 2)]:
            self.assertEqual(s.lengthOfLongestSubstring(inp), want, inp)


if __name__ == "__main__":
    unittest.main()
