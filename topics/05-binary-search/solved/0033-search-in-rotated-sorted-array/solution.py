from typing import List
import unittest


class Solution:
    def search(self, nums: List[int], target: int) -> int:
        lo, hi = 0, len(nums) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if nums[mid] == target:
                return mid
            if nums[lo] <= nums[mid]:  # left half sorted
                if nums[lo] <= target < nums[mid]:
                    hi = mid - 1
                else:
                    lo = mid + 1
            else:  # right half sorted
                if nums[mid] < target <= nums[hi]:
                    lo = mid + 1
                else:
                    hi = mid - 1
        return -1


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.search([4, 5, 6, 7, 0, 1, 2], 0), 4)
        self.assertEqual(s.search([4, 5, 6, 7, 0, 1, 2], 3), -1)
        self.assertEqual(s.search([1], 0), -1)
        self.assertEqual(s.search([3, 1], 1), 1)
        self.assertEqual(s.search([5, 1, 3], 5), 0)
        self.assertEqual(s.search([1, 2, 3, 4, 5], 4), 3)


if __name__ == "__main__":
    unittest.main()
