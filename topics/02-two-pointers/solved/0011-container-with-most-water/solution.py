from typing import List
import unittest


class Solution:
    def maxArea(self, height: List[int]) -> int:
        l, r, best = 0, len(height) - 1, 0
        while l < r:
            best = max(best, (r - l) * min(height[l], height[r]))
            if height[l] < height[r]:
                l += 1
            else:
                r -= 1
        return best


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49)
        self.assertEqual(s.maxArea([1, 1]), 1)
        self.assertEqual(s.maxArea([4, 3, 2, 1, 4]), 16)
        self.assertEqual(s.maxArea([1, 2, 1]), 2)


if __name__ == "__main__":
    unittest.main()
