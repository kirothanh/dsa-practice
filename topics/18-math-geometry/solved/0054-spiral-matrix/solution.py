from typing import List
import unittest


class Solution:
    def spiralOrder(self, m: List[List[int]]) -> List[int]:
        res = []
        top, bottom, left, right = 0, len(m) - 1, 0, len(m[0]) - 1
        while top <= bottom and left <= right:
            res += [m[top][c] for c in range(left, right + 1)]
            top += 1
            res += [m[r][right] for r in range(top, bottom + 1)]
            right -= 1
            if top <= bottom:
                res += [m[bottom][c] for c in range(right, left - 1, -1)]
                bottom -= 1
            if left <= right:
                res += [m[r][left] for r in range(bottom, top - 1, -1)]
                left += 1
        return res


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5])
        self.assertEqual(s.spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]), [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7])
        self.assertEqual(s.spiralOrder([[1, 2, 3]]), [1, 2, 3])
        self.assertEqual(s.spiralOrder([[1], [2], [3]]), [1, 2, 3])
        self.assertEqual(s.spiralOrder([[1, 2], [3, 4], [5, 6]]), [1, 2, 4, 6, 5, 3])


if __name__ == "__main__":
    unittest.main()
