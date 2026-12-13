public class Solution {
    public int longestCommonSubsequence(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];             // row/col 0 = empty prefix = 0
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1)
                        ? dp[i - 1][j - 1] + 1                       // match: diagonal + 1
                        : Math.max(dp[i - 1][j], dp[i][j - 1]);      // skip a char of a or b
        return dp[m][n];
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.longestCommonSubsequence("abcde", "ace"), 3);
        check(s.longestCommonSubsequence("abc", "abc"), 3);
        check(s.longestCommonSubsequence("abc", "def"), 0);
        check(s.longestCommonSubsequence("bsbininm", "jmjkbkjkv"), 1);
        check(s.longestCommonSubsequence("ezupkr", "ubmrapg"), 2);
        System.out.println("All tests passed");
    }
}
