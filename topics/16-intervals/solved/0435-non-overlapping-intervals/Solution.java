import java.util.*;

public class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));   // by END
        int removed = 0;
        long end = Long.MIN_VALUE;                                         // end of the last kept interval
        for (int[] iv : intervals) {
            if (iv[0] >= end) end = iv[1];     // no overlap: keep it
            else removed++;                    // overlaps the kept one, which ends earlier → drop this
        }
        return removed;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 3}}), 1);
        check(s.eraseOverlapIntervals(new int[][]{{1, 2}, {1, 2}, {1, 2}}), 2);
        check(s.eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}}), 0);
        check(s.eraseOverlapIntervals(new int[][]{{1, 100}, {2, 3}, {4, 5}}), 1);
        check(s.eraseOverlapIntervals(new int[][]{{-2147483648, 0}, {0, 2147483647}}), 0);
        System.out.println("All tests passed");
    }
}
