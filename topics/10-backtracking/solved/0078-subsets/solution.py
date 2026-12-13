from typing import List
import unittest


class Solution:
    def subsets(self, nums: List[int]) -> List[List[int]]:
        res, path = [], []

        def dfs(i):
            if i == len(nums):
                res.append(path[:])  # copy
                return
            path.append(nums[i])
            dfs(i + 1)
            path.pop()
            dfs(i + 1)

        dfs(0)
        return res


class Test(unittest.TestCase):
    def test(self):
        norm = lambda r: sorted(sorted(x) for x in r)
        s = Solution()
        self.assertEqual(norm(s.subsets([1, 2, 3])), norm([[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]))
        self.assertEqual(norm(s.subsets([0])), [[], [0]])
        self.assertEqual(len(s.subsets([1, 2, 3, 4, 5])), 32)


if __name__ == "__main__":
    unittest.main()
