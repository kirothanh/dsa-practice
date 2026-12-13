from typing import List
import unittest


class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        res = []
        board = [["."] * n for _ in range(n)]
        cols, diag, anti = set(), set(), set()

        def place(r):
            if r == n:
                res.append(["".join(row) for row in board])
                return
            for c in range(n):
                if c in cols or r - c in diag or r + c in anti:
                    continue
                board[r][c] = "Q"; cols.add(c); diag.add(r - c); anti.add(r + c)
                place(r + 1)
                board[r][c] = "."; cols.remove(c); diag.remove(r - c); anti.remove(r + c)

        place(0)
        return res


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.solveNQueens(4), [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]])
        self.assertEqual(s.solveNQueens(1), [["Q"]])
        self.assertEqual(len(s.solveNQueens(2)), 0)
        self.assertEqual(len(s.solveNQueens(8)), 92)


if __name__ == "__main__":
    unittest.main()
