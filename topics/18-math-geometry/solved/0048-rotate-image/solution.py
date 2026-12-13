from typing import List
import unittest


class Solution:
    def rotate(self, m: List[List[int]]) -> None:
        n = len(m)
        for r in range(n):
            for c in range(r + 1, n):
                m[r][c], m[c][r] = m[c][r], m[r][c]
        for row in m:
            row.reverse()


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        a = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
        s.rotate(a)
        self.assertEqual(a, [[7, 4, 1], [8, 5, 2], [9, 6, 3]])
        b = [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]
        s.rotate(b)
        self.assertEqual(b, [[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]])


if __name__ == "__main__":
    unittest.main()
