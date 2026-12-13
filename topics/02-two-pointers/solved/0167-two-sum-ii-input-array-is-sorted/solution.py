from typing import List
import unittest


class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        l, r = 0, len(numbers) - 1
        while l < r:
            s = numbers[l] + numbers[r]
            if s == target:
                return [l + 1, r + 1]
            if s < target:
                l += 1
            else:
                r -= 1
        return []


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.twoSum([2, 7, 11, 15], 9), [1, 2])
        self.assertEqual(s.twoSum([2, 3, 4], 6), [1, 3])
        self.assertEqual(s.twoSum([-1, 0], -1), [1, 2])
        self.assertEqual(s.twoSum([1, 3, 4, 6, 8, 11, 15], 14), [2, 6])


if __name__ == "__main__":
    unittest.main()
