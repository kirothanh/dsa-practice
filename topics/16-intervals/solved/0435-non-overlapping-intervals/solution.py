from typing import List
import unittest


class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: x[1])
        removed, end = 0, float("-inf")
        for s, e in intervals:
            if s >= end:
                end = e
            else:
                removed += 1
        return removed


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]), 1)
        self.assertEqual(s.eraseOverlapIntervals([[1, 2], [1, 2], [1, 2]]), 2)
        self.assertEqual(s.eraseOverlapIntervals([[1, 2], [2, 3]]), 0)
        self.assertEqual(s.eraseOverlapIntervals([[1, 100], [2, 3], [4, 5]]), 1)


if __name__ == "__main__":
    unittest.main()
