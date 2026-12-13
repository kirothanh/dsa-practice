from typing import List
import unittest


class Solution:
    def minCostConnectPoints(self, points: List[List[int]]) -> int:
        """Kruskal: sort all edges, add the cheapest that joins two components."""
        n = len(points)
        edges = sorted(
            (abs(x1 - x2) + abs(y1 - y2), i, j)
            for i, (x1, y1) in enumerate(points)
            for j, (x2, y2) in enumerate(points)
            if i < j
        )
        parent = list(range(n))

        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        cost = used = 0
        for w, i, j in edges:
            ri, rj = find(i), find(j)
            if ri == rj:
                continue          # would form a cycle
            parent[ri] = rj
            cost += w
            used += 1
            if used == n - 1:     # a spanning tree has n - 1 edges
                break
        return cost


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.minCostConnectPoints([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]), 20)
        self.assertEqual(s.minCostConnectPoints([[3, 12], [-2, 5], [-4, 1]]), 18)
        self.assertEqual(s.minCostConnectPoints([[0, 0]]), 0)
        self.assertEqual(s.minCostConnectPoints([[0, 0], [1, 1], [1, 0], [-1, 1]]), 4)


if __name__ == "__main__":
    unittest.main()
