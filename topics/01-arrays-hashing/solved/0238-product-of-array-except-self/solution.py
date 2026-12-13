from typing import List
import unittest


class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        res = [1] * n
        prefix = 1
        for i in range(n):
            res[i] = prefix
            prefix *= nums[i]
        suffix = 1
        for i in range(n - 1, -1, -1):
            res[i] *= suffix
            suffix *= nums[i]
        return res


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6])
        self.assertEqual(s.productExceptSelf([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0])
        self.assertEqual(s.productExceptSelf([2, 3]), [3, 2])


if __name__ == "__main__":
    unittest.main()
