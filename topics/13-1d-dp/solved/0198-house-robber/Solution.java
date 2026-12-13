public class Solution {
    public int rob(int[] nums) {
        int prev2 = 0, prev1 = 0;                       // rob(i-2), rob(i-1)
        for (int x : nums) {
            int cur = Math.max(prev1, prev2 + x);       // skip x, or take x
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.rob(new int[]{1, 2, 3, 1}), 4);
        check(s.rob(new int[]{2, 7, 9, 3, 1}), 12);
        check(s.rob(new int[]{5}), 5);
        check(s.rob(new int[]{2, 1, 1, 2}), 4);
        System.out.println("All tests passed");
    }
}
