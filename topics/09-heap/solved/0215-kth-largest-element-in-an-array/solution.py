import heapq
from typing import List
import unittest


class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        heap = []  # min-heap
        for x in nums:
            heapq.heappush(heap, x)
            if len(heap) > k:
                heapq.heappop(heap)
        return heap[0]
        # one-liner: return heapq.nlargest(k, nums)[-1]


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.findKthLargest([3, 2, 1, 5, 6, 4], 2), 5)
        self.assertEqual(s.findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4)
        self.assertEqual(s.findKthLargest([1], 1), 1)


if __name__ == "__main__":
    unittest.main()
