from functools import reduce
from operator import xor
from typing import List
import unittest


class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        return reduce(xor, nums, 0)


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.singleNumber([2, 2, 1]), 1)
        self.assertEqual(s.singleNumber([4, 1, 2, 1, 2]), 4)
        self.assertEqual(s.singleNumber([1]), 1)
        self.assertEqual(s.singleNumber([-3, 7, 7]), -3)


if __name__ == "__main__":
    unittest.main()
