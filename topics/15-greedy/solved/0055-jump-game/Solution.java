public class Solution {
    public boolean canJump(int[] nums) {
        int far = 0;                                  // farthest index reachable so far
        for (int i = 0; i < nums.length; i++) {
            if (i > far) return false;                // can't even reach i
            far = Math.max(far, i + nums[i]);
            if (far >= nums.length - 1) return true;
        }
        return true;
    }

    static void check(boolean got, boolean want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.canJump(new int[]{2, 3, 1, 1, 4}), true);
        check(s.canJump(new int[]{3, 2, 1, 0, 4}), false);
        check(s.canJump(new int[]{0}), true);
        check(s.canJump(new int[]{0, 1}), false);
        check(s.canJump(new int[]{2, 0, 0}), true);
        System.out.println("All tests passed");
    }
}
