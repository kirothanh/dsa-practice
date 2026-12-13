from typing import Optional
import unittest


class ListNode:
    def __init__(self, x):
        self.val, self.next = x, None


class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next
            if slow is fast:  # identity, not equality
                return True
        return False


def build(vals, pos):
    nodes = [ListNode(v) for v in vals]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    if pos >= 0:
        nodes[-1].next = nodes[pos]
    return nodes[0] if nodes else None


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertTrue(s.hasCycle(build([3, 2, 0, -4], 1)))
        self.assertTrue(s.hasCycle(build([1, 2], 0)))
        self.assertFalse(s.hasCycle(build([1], -1)))
        self.assertFalse(s.hasCycle(build([], -1)))


if __name__ == "__main__":
    unittest.main()
