from typing import List
import unittest


class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates.sort()
        res, path = [], []

        def dfs(start, rem):
            if rem == 0:
                res.append(path[:])
                return
            for j in range(start, len(candidates)):
                if candidates[j] > rem:
                    break
                path.append(candidates[j])
                dfs(j, rem - candidates[j])
                path.pop()

        dfs(0, target)
        return res


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.combinationSum([2, 3, 6, 7], 7), [[2, 2, 3], [7]])
        self.assertEqual(s.combinationSum([2, 3, 5], 8), [[2, 2, 2, 2], [2, 3, 3], [3, 5]])
        self.assertEqual(s.combinationSum([2], 1), [])


if __name__ == "__main__":
    unittest.main()
