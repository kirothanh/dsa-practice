from typing import List
import unittest


class Solution:
    def search(self, nums: List[int], target: int) -> int:
        lo, hi = 0, len(nums) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if nums[mid] == target:
                return mid
            if nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid - 1
        return -1


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.search([-1, 0, 3, 5, 9, 12], 9), 4)
        self.assertEqual(s.search([-1, 0, 3, 5, 9, 12], 2), -1)
        self.assertEqual(s.search([5], 5), 0)
        self.assertEqual(s.search([5], -5), -1)
        self.assertEqual(s.search([1, 2], 2), 1)


if __name__ == "__main__":
    unittest.main()
