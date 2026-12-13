from typing import List
import unittest


class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        cur = best = nums[0]
        for x in nums[1:]:
            cur = max(x, cur + x)
            best = max(best, cur)
        return best


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6)
        self.assertEqual(s.maxSubArray([1]), 1)
        self.assertEqual(s.maxSubArray([5, 4, -1, 7, 8]), 23)
        self.assertEqual(s.maxSubArray([-3, -1, -2]), -1)


if __name__ == "__main__":
    unittest.main()
