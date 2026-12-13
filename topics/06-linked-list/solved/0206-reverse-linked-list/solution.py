from typing import Optional
import unittest


class ListNode:
    def __init__(self, val=0, next=None):
        self.val, self.next = val, next


class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev, cur = None, head
        while cur:
            cur.next, prev, cur = prev, cur, cur.next  # right side is evaluated first
        return prev


def build(vals):
    head = None
    for v in reversed(vals):
        head = ListNode(v, head)
    return head


def to_list(n):
    out = []
    while n:
        out.append(n.val)
        n = n.next
    return out


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(to_list(s.reverseList(build([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1])
        self.assertEqual(to_list(s.reverseList(build([1, 2]))), [2, 1])
        self.assertEqual(to_list(s.reverseList(build([]))), [])


if __name__ == "__main__":
    unittest.main()
