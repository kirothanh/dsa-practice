from typing import List
import unittest


class Solution:
    def canJump(self, nums: List[int]) -> bool:
        goal = len(nums) - 1          # "move the goal backwards" version
        for i in range(len(nums) - 2, -1, -1):
            if i + nums[i] >= goal:
                goal = i
        return goal == 0


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertTrue(s.canJump([2, 3, 1, 1, 4]))
        self.assertFalse(s.canJump([3, 2, 1, 0, 4]))
        self.assertTrue(s.canJump([0]))
        self.assertFalse(s.canJump([0, 1]))
        self.assertTrue(s.canJump([2, 0, 0]))


if __name__ == "__main__":
    unittest.main()
