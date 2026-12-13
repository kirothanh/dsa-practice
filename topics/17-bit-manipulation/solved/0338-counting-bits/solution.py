from typing import List
import unittest


class Solution:
    def countBits(self, n: int) -> List[int]:
        bits = [0] * (n + 1)
        for i in range(1, n + 1):
            bits[i] = bits[i >> 1] + (i & 1)
        return bits


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.countBits(2), [0, 1, 1])
        self.assertEqual(s.countBits(5), [0, 1, 1, 2, 1, 2])
        self.assertEqual(s.countBits(0), [0])
        self.assertEqual(s.countBits(1000), [bin(i).count("1") for i in range(1001)])


if __name__ == "__main__":
    unittest.main()
