import java.util.*;

public class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();                    // nodes in the current level
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode n = q.poll();
                level.add(n.val);
                if (n.left != null) q.offer(n.left);
                if (n.right != null) q.offer(n.right);
            }
            res.add(level);
        }
        return res;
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
    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.levelOrder(build(3, 9, 20, null, null, 15, 7)).toString(), "[[3], [9, 20], [15, 7]]");
        check(s.levelOrder(build(1)).toString(), "[[1]]");
        check(s.levelOrder(build()).toString(), "[]");
        check(s.levelOrder(build(1, 2, 3, 4, null, null, 5)).toString(), "[[1], [2, 3], [4, 5]]");
        System.out.println("All tests passed");
    }
}

class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}
