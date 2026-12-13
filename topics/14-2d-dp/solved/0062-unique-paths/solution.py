import unittest


class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        row = [1] * n
        for _ in range(1, m):
            for c in range(1, n):
                row[c] += row[c - 1]
        return row[-1]
        # math: return math.comb(m + n - 2, m - 1)


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.uniquePaths(3, 7), 28)
        self.assertEqual(s.uniquePaths(3, 2), 3)
        self.assertEqual(s.uniquePaths(1, 1), 1)
        self.assertEqual(s.uniquePaths(10, 10), 48620)


if __name__ == "__main__":
    unittest.main()
