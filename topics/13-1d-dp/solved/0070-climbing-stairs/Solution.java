import java.util.*;

public class Solution {
    // Stage 4 (final answer): two rolling variables, O(1) space
    public int climbStairs(int n) {
        int prev2 = 1, prev1 = 1;          // ways(0), ways(1)
        for (int i = 2; i <= n; i++) {
            int cur = prev1 + prev2;       // ways(i) = ways(i-1) + ways(i-2)
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    // Stage 1: plain recursion, O(2^n): too slow for n = 45
    int naive(int n) { return n <= 1 ? 1 : naive(n - 1) + naive(n - 2); }

    // Stage 2: memoization (top-down)
    int memo(int n, Map<Integer, Integer> cache) {
        if (n <= 1) return 1;
        if (cache.containsKey(n)) return cache.get(n);
        int res = memo(n - 1, cache) + memo(n - 2, cache);
        cache.put(n, res);
        return res;
    }

    // Stage 3: table (bottom-up)
    int table(int n) {
        int[] dp = new int[n + 1];
        dp[0] = 1;
        if (n >= 1) dp[1] = 1;
        for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        int[][] cases = {{1, 1}, {2, 2}, {3, 3}, {5, 8}, {10, 89}};
        for (int[] c : cases) {
            check(s.climbStairs(c[0]), c[1]);
            check(s.naive(c[0]), c[1]);
            check(s.memo(c[0], new HashMap<>()), c[1]);
            check(s.table(c[0]), c[1]);
        }
        check(s.climbStairs(45), 1836311903);
        System.out.println("All tests passed");
    }
}
