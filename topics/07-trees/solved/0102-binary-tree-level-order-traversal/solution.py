from collections import deque
from typing import List, Optional
import unittest


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


class Solution:
    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        res = []
        q = deque([root] if root else [])
        while q:
            level = []
            for _ in range(len(q)):  # len(q) is evaluated once: exactly one level
                n = q.popleft()
                level.append(n.val)
                if n.left:
                    q.append(n.left)
                if n.right:
                    q.append(n.right)
            res.append(level)
        return res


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
        self.assertEqual(s.levelOrder(build([3, 9, 20, None, None, 15, 7])), [[3], [9, 20], [15, 7]])
        self.assertEqual(s.levelOrder(build([1])), [[1]])
        self.assertEqual(s.levelOrder(build([])), [])
        self.assertEqual(s.levelOrder(build([1, 2, 3, 4, None, None, 5])), [[1], [2, 3], [4, 5]])


if __name__ == "__main__":
    unittest.main()
