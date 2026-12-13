import java.util.*;

public class Solution {
    public List<Integer> spiralOrder(int[][] m) {
        List<Integer> res = new ArrayList<>();
        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) res.add(m[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) res.add(m[r][right]);
            right--;
            if (top <= bottom) {                                     // a row is still left
                for (int c = right; c >= left; c--) res.add(m[bottom][c]);
                bottom--;
            }
            if (left <= right) {                                     // a column is still left
                for (int r = bottom; r >= top; r--) res.add(m[r][left]);
                left++;
            }
        }
        return res;
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}).toString(), "[1, 2, 3, 6, 9, 8, 7, 4, 5]");
        check(s.spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}).toString(), "[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]");
        check(s.spiralOrder(new int[][]{{1, 2, 3}}).toString(), "[1, 2, 3]");
        check(s.spiralOrder(new int[][]{{1}, {2}, {3}}).toString(), "[1, 2, 3]");
        check(s.spiralOrder(new int[][]{{1, 2}, {3, 4}, {5, 6}}).toString(), "[1, 2, 4, 6, 5, 3]");
        System.out.println("All tests passed");
    }
}
