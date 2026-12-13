from typing import List
import unittest


class Solution:
    def dailyTemperatures(self, temps: List[int]) -> List[int]:
        ans = [0] * len(temps)
        st = []  # indices with decreasing temperatures
        for i, t in enumerate(temps):
            while st and t > temps[st[-1]]:
                j = st.pop()
                ans[j] = i - j
            st.append(i)
        return ans


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0])
        self.assertEqual(s.dailyTemperatures([30, 40, 50, 60]), [1, 1, 1, 0])
        self.assertEqual(s.dailyTemperatures([30, 60, 90]), [1, 1, 0])
        self.assertEqual(s.dailyTemperatures([50, 50, 50]), [0, 0, 0])


if __name__ == "__main__":
    unittest.main()
