public class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, (r - l) * Math.min(height[l], height[r]));
            if (height[l] < height[r]) l++;   // the shorter wall can't do better: discard it
            else r--;
        }
        return best;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7}), 49);
        check(s.maxArea(new int[]{1, 1}), 1);
        check(s.maxArea(new int[]{4, 3, 2, 1, 4}), 16);
        check(s.maxArea(new int[]{1, 2, 1}), 2);
        System.out.println("All tests passed");
    }
}
