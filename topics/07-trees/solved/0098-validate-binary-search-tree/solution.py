from collections import deque
from typing import Optional
import unittest


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        def valid(n, low, high):
            if not n:
                return True
            if not (low < n.val < high):
                return False
            return valid(n.left, low, n.val) and valid(n.right, n.val, high)

        return valid(root, float("-inf"), float("inf"))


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
        self.assertTrue(s.isValidBST(build([2, 1, 3])))
        self.assertFalse(s.isValidBST(build([5, 1, 4, None, None, 3, 6])))
        self.assertFalse(s.isValidBST(build([5, 4, 6, None, None, 3, 7])))
        self.assertFalse(s.isValidBST(build([2, 2, 2])))
        self.assertTrue(s.isValidBST(build([2147483647])))


if __name__ == "__main__":
    unittest.main()
