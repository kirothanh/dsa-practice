from typing import List
import unittest


class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        INF = float("inf")
        dp = [0] + [INF] * amount
        for a in range(1, amount + 1):
            for c in coins:
                if c <= a:
                    dp[a] = min(dp[a], dp[a - c] + 1)
        return -1 if dp[amount] == INF else dp[amount]


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.coinChange([1, 2, 5], 11), 3)
        self.assertEqual(s.coinChange([2], 3), -1)
        self.assertEqual(s.coinChange([1], 0), 0)
        self.assertEqual(s.coinChange([1, 3, 4], 6), 2)
        self.assertEqual(s.coinChange([186, 419, 83, 408], 6249), 20)


if __name__ == "__main__":
    unittest.main()
