from typing import List
import unittest


class Solution:
    def rob(self, nums: List[int]) -> int:
        prev2 = prev1 = 0
        for x in nums:
            prev2, prev1 = prev1, max(prev1, prev2 + x)
        return prev1


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.rob([1, 2, 3, 1]), 4)
        self.assertEqual(s.rob([2, 7, 9, 3, 1]), 12)
        self.assertEqual(s.rob([5]), 5)
        self.assertEqual(s.rob([2, 1, 1, 2]), 4)


if __name__ == "__main__":
    unittest.main()
