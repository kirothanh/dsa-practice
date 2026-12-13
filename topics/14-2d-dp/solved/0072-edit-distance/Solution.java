public class Solution {
    public int minDistance(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;            // delete all i chars
        for (int j = 0; j <= n; j++) dp[0][j] = j;            // insert all j chars
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1],            // replace
                                    Math.min(dp[i - 1][j],                // delete
                                             dp[i][j - 1]));              // insert
            }
        return dp[m][n];
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.minDistance("horse", "ros"), 3);
        check(s.minDistance("intention", "execution"), 5);
        check(s.minDistance("", "abc"), 3);
        check(s.minDistance("abc", ""), 3);
        check(s.minDistance("same", "same"), 0);
        System.out.println("All tests passed");
    }
}
