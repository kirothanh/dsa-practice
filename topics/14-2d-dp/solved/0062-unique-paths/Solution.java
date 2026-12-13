import java.util.*;

public class Solution {
    public int uniquePaths(int m, int n) {
        int[] row = new int[n];
        Arrays.fill(row, 1);                       // first row: one way to reach each cell
        for (int r = 1; r < m; r++)
            for (int c = 1; c < n; c++)
                row[c] += row[c - 1];              // from above (old row[c]) + from the left (new row[c-1])
        return row[n - 1];
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.uniquePaths(3, 7), 28);
        check(s.uniquePaths(3, 2), 3);
        check(s.uniquePaths(1, 1), 1);
        check(s.uniquePaths(1, 5), 1);
        check(s.uniquePaths(10, 10), 48620);
        System.out.println("All tests passed");
    }
}
