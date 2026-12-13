import java.util.*;

public class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> res = new ArrayList<>();
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '.');
        boolean[] cols = new boolean[n], diag = new boolean[2 * n], anti = new boolean[2 * n];
        place(0, n, board, cols, diag, anti, res);
        return res;
    }

    private void place(int r, int n, char[][] board, boolean[] cols, boolean[] diag, boolean[] anti, List<List<String>> res) {
        if (r == n) {
            List<String> b = new ArrayList<>();
            for (char[] row : board) b.add(new String(row));
            res.add(b);
            return;
        }
        for (int c = 0; c < n; c++) {
            int d = r - c + n, a = r + c;                // shift r - c by n so the index is >= 0
            if (cols[c] || diag[d] || anti[a]) continue;
            board[r][c] = 'Q'; cols[c] = diag[d] = anti[a] = true;
            place(r + 1, n, board, cols, diag, anti, res);
            board[r][c] = '.'; cols[c] = diag[d] = anti[a] = false;   // backtrack
        }
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.solveNQueens(4).toString(), "[[.Q.., ...Q, Q..., ..Q.], [..Q., Q..., ...Q, .Q..]]");
        check(s.solveNQueens(1).toString(), "[[Q]]");
        check(String.valueOf(s.solveNQueens(2).size()), "0");
        check(String.valueOf(s.solveNQueens(8).size()), "92");
        System.out.println("All tests passed");
    }
}
