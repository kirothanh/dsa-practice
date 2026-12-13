from typing import List
import unittest


class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        st, best, n = [], 0, len(heights)
        for i in range(n + 1):
            h = 0 if i == n else heights[i]
            while st and h < heights[st[-1]]:
                height = heights[st.pop()]
                left = st[-1] if st else -1
                best = max(best, height * (i - left - 1))
            st.append(i)
        return best


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.largestRectangleArea([2, 1, 5, 6, 2, 3]), 10)
        self.assertEqual(s.largestRectangleArea([2, 4]), 4)
        self.assertEqual(s.largestRectangleArea([1, 1, 1, 1]), 4)
        self.assertEqual(s.largestRectangleArea([6, 2, 5, 4, 5, 1, 6]), 12)
        self.assertEqual(s.largestRectangleArea([5]), 5)


if __name__ == "__main__":
    unittest.main()
