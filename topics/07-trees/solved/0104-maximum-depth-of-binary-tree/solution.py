from collections import deque
from typing import Optional
import unittest


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))


def build(vals):
    if not vals or vals[0] is None:
        return None
    root = TreeNode(vals[0])
    q = deque([root])
    for i in range(1, len(vals), 2):
        n = q.popleft()
        if vals[i] is not None:
            n.left = TreeNode(vals[i]); q.append(n.left)
        if i + 1 < len(vals) and vals[i + 1] is not None:
            n.right = TreeNode(vals[i + 1]); q.append(n.right)
    return root


class Test(unittest.TestCase):
    def test(self):
        s = Solution()
        self.assertEqual(s.maxDepth(build([3, 9, 20, None, None, 15, 7])), 3)
        self.assertEqual(s.maxDepth(build([1, None, 2])), 2)
        self.assertEqual(s.maxDepth(build([])), 0)
        self.assertEqual(s.maxDepth(build([1, 2, None, 3, None, 4])), 4)


if __name__ == "__main__":
    unittest.main()
