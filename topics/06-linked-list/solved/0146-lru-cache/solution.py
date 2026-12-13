from collections import OrderedDict
import unittest


class Node:
    __slots__ = ("key", "val", "prev", "next")

    def __init__(self, key=0, val=0):
        self.key, self.val, self.prev, self.next = key, val, None, None


class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.map = {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, n):
        n.prev.next, n.next.prev = n.next, n.prev

    def _add_front(self, n):
        n.prev, n.next = self.head, self.head.next
        self.head.next.prev = n
        self.head.next = n

    def get(self, key: int) -> int:
        n = self.map.get(key)
        if not n:
            return -1
        self._remove(n)
        self._add_front(n)
        return n.val

    def put(self, key: int, value: int) -> None:
        if key in self.map:
            n = self.map[key]
            n.val = value
            self._remove(n)
            self._add_front(n)
            return
        n = Node(key, value)
        self.map[key] = n
        self._add_front(n)
        if len(self.map) > self.capacity:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.key]


class LRUCacheOrdered:
    """Short version with OrderedDict."""

    def __init__(self, capacity: int):
        self.capacity, self.d = capacity, OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.d:
            return -1
        self.d.move_to_end(key)
        return self.d[key]

    def put(self, key: int, value: int) -> None:
        self.d[key] = value
        self.d.move_to_end(key)
        if len(self.d) > self.capacity:
            self.d.popitem(last=False)


class Test(unittest.TestCase):
    def test(self):
        for Impl in (LRUCache, LRUCacheOrdered):
            c = Impl(2)
            c.put(1, 1); c.put(2, 2)
            self.assertEqual(c.get(1), 1)
            c.put(3, 3)
            self.assertEqual(c.get(2), -1)
            c.put(4, 4)
            self.assertEqual(c.get(1), -1)
            self.assertEqual(c.get(3), 3)
            self.assertEqual(c.get(4), 4)
            d = Impl(2)
            d.put(2, 1); d.put(2, 2)
            self.assertEqual(d.get(2), 2)
            d.put(1, 1); d.put(4, 1)
            self.assertEqual(d.get(2), -1)


if __name__ == "__main__":
    unittest.main()
