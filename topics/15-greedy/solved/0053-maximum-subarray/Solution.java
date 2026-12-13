public class Solution {
    public int maxSubArray(int[] nums) {
        int cur = nums[0], best = nums[0];               // not 0: all-negative arrays exist
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);      // restart or extend
            best = Math.max(best, cur);
        }
        return best;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}), 6);
        check(s.maxSubArray(new int[]{1}), 1);
        check(s.maxSubArray(new int[]{5, 4, -1, 7, 8}), 23);
        check(s.maxSubArray(new int[]{-3, -1, -2}), -1);
        System.out.println("All tests passed");
    }
}
