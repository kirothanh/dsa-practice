public class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;            // invariant: target, if present, is in [lo, hi]
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;             // no overflow
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.search(new int[]{-1, 0, 3, 5, 9, 12}, 9), 4);
        check(s.search(new int[]{-1, 0, 3, 5, 9, 12}, 2), -1);
        check(s.search(new int[]{5}, 5), 0);
        check(s.search(new int[]{5}, -5), -1);
        check(s.search(new int[]{1, 2}, 2), 1);
        System.out.println("All tests passed");
    }
}
