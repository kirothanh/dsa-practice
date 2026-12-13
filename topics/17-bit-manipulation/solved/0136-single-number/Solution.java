public class Solution {
    public int singleNumber(int[] nums) {
        int x = 0;
        for (int n : nums) x ^= n;     // pairs cancel: a ^ a = 0
        return x;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.singleNumber(new int[]{2, 2, 1}), 1);
        check(s.singleNumber(new int[]{4, 1, 2, 1, 2}), 4);
        check(s.singleNumber(new int[]{1}), 1);
        check(s.singleNumber(new int[]{-3, 7, 7}), -3);
        System.out.println("All tests passed");
    }
}
