import java.util.*;

public class Solution {
    public boolean isValidBST(TreeNode root) {
        return valid(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean valid(TreeNode n, long low, long high) {   // n.val must be in (low, high)
        if (n == null) return true;
        if (n.val <= low || n.val >= high) return false;
        return valid(n.left, low, n.val) && valid(n.right, n.val, high);
    }

    // ---------------------------------------------------------------- tests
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
    static void check(boolean got, boolean want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.isValidBST(build(2, 1, 3)), true);
        check(s.isValidBST(build(5, 1, 4, null, null, 3, 6)), false);
        check(s.isValidBST(build(5, 4, 6, null, null, 3, 7)), false);   // the "grandparent" trap
        check(s.isValidBST(build(2, 2, 2)), false);                     // duplicates are not allowed
        check(s.isValidBST(build(2147483647)), true);                   // needs long bounds
        check(s.isValidBST(build(-2147483648, null, 2147483647)), true);
        System.out.println("All tests passed");
    }
}

class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}
