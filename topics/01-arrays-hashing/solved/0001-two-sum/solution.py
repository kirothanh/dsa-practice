from typing import List
import unittest


class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}  # value -> index
        for i, x in enumerate(nums):
            if target - x in seen:
                return [seen[target - x], i]
            seen[x] = i
        return []


# ---------------------------------------------------------------- tests: python3 solution.py
class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.twoSum([2, 7, 11, 15], 9), [0, 1])
        self.assertEqual(s.twoSum([3, 2, 4], 6), [1, 2])
        self.assertEqual(s.twoSum([3, 3], 6), [0, 1])
        self.assertEqual(s.twoSum([-3, 4, 3, 90], 0), [0, 2])


if __name__ == "__main__":
    unittest.main()
