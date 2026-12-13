import java.util.*;

public class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        dfs(nums, 0, new ArrayList<>(), res);
        return res;
    }

    private void dfs(int[] nums, int i, List<Integer> path, List<List<Integer>> res) {
        if (i == nums.length) {
            res.add(new ArrayList<>(path));        // COPY: path keeps changing
            return;
        }
        path.add(nums[i]);                         // choose nums[i]
        dfs(nums, i + 1, path, res);
        path.remove(path.size() - 1);              // un-choose (backtrack)
        dfs(nums, i + 1, path, res);               // skip nums[i]
    }

    static String norm(List<List<Integer>> r) {
        List<String> parts = new ArrayList<>();
        for (List<Integer> s : r) { List<Integer> c = new ArrayList<>(s); Collections.sort(c); parts.add(c.toString()); }
        Collections.sort(parts);
        return parts.toString();
    }
    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(norm(s.subsets(new int[]{1, 2, 3})), "[[1, 2, 3], [1, 2], [1, 3], [1], [2, 3], [2], [3], []]");
        check(norm(s.subsets(new int[]{0})), "[[0], []]");
        check(String.valueOf(s.subsets(new int[]{1, 2, 3, 4, 5}).size()), "32");
        System.out.println("All tests passed");
    }
}
