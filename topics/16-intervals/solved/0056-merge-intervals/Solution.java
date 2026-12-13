import java.util.*;

public class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        for (int[] cur : intervals) {
            if (!res.isEmpty() && cur[0] <= res.get(res.size() - 1)[1]) {
                int[] last = res.get(res.size() - 1);
                last[1] = Math.max(last[1], cur[1]);          // overlap: extend
            } else {
                res.add(cur);                                  // gap: start a new interval
            }
        }
        return res.toArray(new int[0][]);
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(Arrays.deepToString(s.merge(new int[][]{{1, 3}, {2, 6}, {8, 10}, {15, 18}})), "[[1, 6], [8, 10], [15, 18]]");
        check(Arrays.deepToString(s.merge(new int[][]{{1, 4}, {4, 5}})), "[[1, 5]]");
        check(Arrays.deepToString(s.merge(new int[][]{{1, 10}, {2, 3}, {4, 5}})), "[[1, 10]]");
        check(Arrays.deepToString(s.merge(new int[][]{{4, 7}, {1, 4}})), "[[1, 7]]");
        System.out.println("All tests passed");
    }
}
