from typing import List
import unittest


class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])
        res = []
        for s, e in intervals:
            if res and s <= res[-1][1]:
                res[-1][1] = max(res[-1][1], e)
            else:
                res.append([s, e])
        return res


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.merge([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]])
        self.assertEqual(s.merge([[1, 4], [4, 5]]), [[1, 5]])
        self.assertEqual(s.merge([[1, 10], [2, 3], [4, 5]]), [[1, 10]])
        self.assertEqual(s.merge([[4, 7], [1, 4]]), [[1, 7]])


if __name__ == "__main__":
    unittest.main()
