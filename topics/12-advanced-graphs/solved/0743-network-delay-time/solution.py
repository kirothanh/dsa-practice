from collections import defaultdict
import heapq
from typing import List
import unittest


class Solution:
    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:
        adj = defaultdict(list)
        for u, v, w in times:
            adj[u].append((v, w))
        dist = {}
        heap = [(0, k)]
        while heap:
            d, u = heapq.heappop(heap)
            if u in dist:
                continue
            dist[u] = d
            for v, w in adj[u]:
                if v not in dist:
                    heapq.heappush(heap, (d + w, v))
        return max(dist.values()) if len(dist) == n else -1


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.networkDelayTime([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2), 2)
        self.assertEqual(s.networkDelayTime([[1, 2, 1]], 2, 1), 1)
        self.assertEqual(s.networkDelayTime([[1, 2, 1]], 2, 2), -1)
        self.assertEqual(s.networkDelayTime([[1, 2, 4], [1, 3, 1], [3, 2, 1]], 3, 1), 2)


if __name__ == "__main__":
    unittest.main()
