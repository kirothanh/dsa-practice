import unittest


class Solution:
    def minDistance(self, a: str, b: str) -> int:
        m, n = len(a), len(b)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m + 1):
            dp[i][0] = i
        for j in range(n + 1):
            dp[0][j] = j
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if a[i - 1] == b[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1]
                else:
                    dp[i][j] = 1 + min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1])
        return dp[m][n]


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.minDistance("horse", "ros"), 3)
        self.assertEqual(s.minDistance("intention", "execution"), 5)
        self.assertEqual(s.minDistance("", "abc"), 3)
        self.assertEqual(s.minDistance("abc", ""), 3)
        self.assertEqual(s.minDistance("same", "same"), 0)


if __name__ == "__main__":
    unittest.main()
