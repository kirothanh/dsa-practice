from collections import deque
from typing import List
import unittest


class Solution:
    def orangesRotting(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        q, fresh = deque(), 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] == 2:
                    q.append((r, c))
                elif grid[r][c] == 1:
                    fresh += 1
        minutes = 0
        while q and fresh:
            minutes += 1
            for _ in range(len(q)):
                x, y = q.popleft()
                for r, c in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= r < m and 0 <= c < n and grid[r][c] == 1:
                        grid[r][c] = 2
                        fresh -= 1
                        q.append((r, c))
        return minutes if fresh == 0 else -1


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), 4)
        self.assertEqual(s.orangesRotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), -1)
        self.assertEqual(s.orangesRotting([[0, 2]]), 0)
        self.assertEqual(s.orangesRotting([[2, 1, 1, 1, 2]]), 2)


if __name__ == "__main__":
    unittest.main()
