import java.util.*;

public class Solution {
    public void rotate(int[][] m) {
        int n = m.length;
        for (int r = 0; r < n; r++)                       // 1. transpose (only above the diagonal!)
            for (int c = r + 1; c < n; c++) {
                int t = m[r][c]; m[r][c] = m[c][r]; m[c][r] = t;
            }
        for (int[] row : m)                               // 2. reverse every row
            for (int l = 0, r = n - 1; l < r; l++, r--) {
                int t = row[l]; row[l] = row[r]; row[r] = t;
            }
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        int[][] a = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        s.rotate(a);
        check(Arrays.deepToString(a), "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]");
        int[][] b = {{5, 1, 9, 11}, {2, 4, 8, 10}, {13, 3, 6, 7}, {15, 14, 12, 16}};
        s.rotate(b);
        check(Arrays.deepToString(b), "[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]");
        int[][] c = {{1}};
        s.rotate(c);
        check(Arrays.deepToString(c), "[[1]]");
        System.out.println("All tests passed");
    }
}
