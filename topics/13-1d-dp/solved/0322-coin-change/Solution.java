import java.util.*;

public class Solution {
    public int coinChange(int[] coins, int amount) {
        int INF = amount + 1;                         // more than any possible answer
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++)
            for (int c : coins)
                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);   // c is the last coin
        return dp[amount] == INF ? -1 : dp[amount];
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.coinChange(new int[]{1, 2, 5}, 11), 3);
        check(s.coinChange(new int[]{2}, 3), -1);
        check(s.coinChange(new int[]{1}, 0), 0);
        check(s.coinChange(new int[]{1, 3, 4}, 6), 2);        // greedy would say 3
        check(s.coinChange(new int[]{186, 419, 83, 408}, 6249), 20);
        System.out.println("All tests passed");
    }
}
