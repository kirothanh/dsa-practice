from typing import List
import unittest


class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        adj = [[] for _ in range(numCourses)]
        for a, b in prerequisites:
            adj[b].append(a)
        WHITE, GRAY, BLACK = 0, 1, 2
        color = [WHITE] * numCourses

        def has_cycle(u):
            color[u] = GRAY                      # on the current path
            for v in adj[u]:
                if color[v] == GRAY:             # back edge → cycle
                    return True
                if color[v] == WHITE and has_cycle(v):
                    return True
            color[u] = BLACK                     # fully explored, safe
            return False

        return not any(color[u] == WHITE and has_cycle(u) for u in range(numCourses))


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertTrue(s.canFinish(2, [[1, 0]]))
        self.assertFalse(s.canFinish(2, [[1, 0], [0, 1]]))
        self.assertTrue(s.canFinish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]))
        self.assertFalse(s.canFinish(3, [[0, 1], [1, 2], [2, 0]]))
        self.assertTrue(s.canFinish(1, []))


if __name__ == "__main__":
    unittest.main()
