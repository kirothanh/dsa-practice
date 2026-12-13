import heapq
import unittest


class MedianFinder:
    def __init__(self):
        self.small = []  # max-heap via negated values: lower half
        self.large = []  # min-heap: upper half

    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2


class Test(unittest.TestCase):
    def test(self):
        m = MedianFinder()
        m.addNum(1); m.addNum(2)
        self.assertEqual(m.findMedian(), 1.5)
        m.addNum(3)
        self.assertEqual(m.findMedian(), 2)
        w = MedianFinder()
        for x, want in zip([5, 2, 8, -1, 7, 7], [5, 3.5, 5, 3.5, 5, 6]):
            w.addNum(x)
            self.assertEqual(w.findMedian(), want)


if __name__ == "__main__":
    unittest.main()
