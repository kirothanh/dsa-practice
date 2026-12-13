from typing import List
import unittest


class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        lo, hi = 1, max(piles)
        while lo < hi:
            k = (lo + hi) // 2
            if sum((p + k - 1) // k for p in piles) <= h:  # ceil without floats
                hi = k
            else:
                lo = k + 1
        return lo


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.minEatingSpeed([3, 6, 7, 11], 8), 4)
        self.assertEqual(s.minEatingSpeed([30, 11, 23, 4, 20], 5), 30)
        self.assertEqual(s.minEatingSpeed([30, 11, 23, 4, 20], 6), 23)
        self.assertEqual(s.minEatingSpeed([1000000000], 2), 500000000)


if __name__ == "__main__":
    unittest.main()
