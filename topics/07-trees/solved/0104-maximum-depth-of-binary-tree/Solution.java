import java.util.*;

public class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;                                    // base case: empty tree
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    // ---------------------------------------------------------------- tests
    // build from LeetCode level-order notation, null = missing child
    static TreeNode build(Integer... v) {
        if (v.length == 0 || v[0] == null) return null;
        TreeNode root = new TreeNode(v[0]);
        Queue<TreeNode> q = new ArrayDeque<>(List.of(root));
        for (int i = 1; i < v.length; i += 2) {
            TreeNode n = q.poll();
            if (v[i] != null) q.add(n.left = new TreeNode(v[i]));
            if (i + 1 < v.length && v[i + 1] != null) q.add(n.right = new TreeNode(v[i + 1]));
        }
        return root;
    }
    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.maxDepth(build(3, 9, 20, null, null, 15, 7)), 3);
        check(s.maxDepth(build(1, null, 2)), 2);
        check(s.maxDepth(build()), 0);
        check(s.maxDepth(build(1, 2, null, 3, null, 4)), 4);
        System.out.println("All tests passed");
    }
}

class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}
