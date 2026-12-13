import unittest


class Solution:
    def longestCommonSubsequence(self, a: str, b: str) -> int:
        m, n = len(a), len(b)
        dp = [[0] * (n + 1) for _ in range(m + 1)]  # NOT [[0]*(n+1)]*(m+1): that shares one row
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if a[i - 1] == b[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1] + 1
                else:
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
        return dp[m][n]


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.longestCommonSubsequence("abcde", "ace"), 3)
        self.assertEqual(s.longestCommonSubsequence("abc", "abc"), 3)
        self.assertEqual(s.longestCommonSubsequence("abc", "def"), 0)
        self.assertEqual(s.longestCommonSubsequence("ezupkr", "ubmrapg"), 2)


if __name__ == "__main__":
    unittest.main()
