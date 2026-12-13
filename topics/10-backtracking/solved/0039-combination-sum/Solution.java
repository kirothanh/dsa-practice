import java.util.*;

public class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        Arrays.sort(candidates);                       // enables the "break" pruning
        List<List<Integer>> res = new ArrayList<>();
        dfs(candidates, 0, target, new ArrayList<>(), res);
        return res;
    }

    private void dfs(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> res) {
        if (rem == 0) { res.add(new ArrayList<>(path)); return; }
        for (int j = start; j < c.length; j++) {
            if (c[j] > rem) break;                     // sorted → every later candidate is too big
            path.add(c[j]);
            dfs(c, j, rem - c[j], path, res);          // j, not j + 1: reuse allowed
            path.remove(path.size() - 1);
        }
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.combinationSum(new int[]{2, 3, 6, 7}, 7).toString(), "[[2, 2, 3], [7]]");
        check(s.combinationSum(new int[]{2, 3, 5}, 8).toString(), "[[2, 2, 2, 2], [2, 3, 3], [3, 5]]");
        check(s.combinationSum(new int[]{2}, 1).toString(), "[]");
        System.out.println("All tests passed");
    }
}
