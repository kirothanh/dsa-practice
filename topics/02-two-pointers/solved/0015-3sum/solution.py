from typing import List
import unittest


class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        res = []
        for i in range(len(nums) - 2):
            if nums[i] > 0:
                break
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            l, r = i + 1, len(nums) - 1
            while l < r:
                s = nums[i] + nums[l] + nums[r]
                if s < 0:
                    l += 1
                elif s > 0:
                    r -= 1
                else:
                    res.append([nums[i], nums[l], nums[r]])
                    l += 1
                    while l < r and nums[l] == nums[l - 1]:
                        l += 1
        return res


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]])
        self.assertEqual(s.threeSum([0, 1, 1]), [])
        self.assertEqual(s.threeSum([0, 0, 0, 0]), [[0, 0, 0]])
        self.assertEqual(s.threeSum([-2, 0, 0, 2, 2]), [[-2, 0, 2]])


if __name__ == "__main__":
    unittest.main()
