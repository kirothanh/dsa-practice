from functools import cache
import unittest


class Solution:
    def climbStairs(self, n: int) -> int:
        prev2, prev1 = 1, 1
        for _ in range(2, n + 1):
            prev2, prev1 = prev1, prev1 + prev2
        return prev1

    def climbMemo(self, n: int) -> int:
        @cache                       # memoization in one line
        def ways(i):
            return 1 if i <= 1 else ways(i - 1) + ways(i - 2)

        return ways(n)


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        for n, want in [(1, 1), (2, 2), (3, 3), (5, 8), (10, 89), (45, 1836311903)]:
            self.assertEqual(s.climbStairs(n), want)
            self.assertEqual(s.climbMemo(n), want)


if __name__ == "__main__":
    unittest.main()
