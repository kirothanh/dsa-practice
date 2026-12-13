public class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[lo] <= nums[mid]) {                          // left half [lo..mid] is sorted
                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {                                              // right half [mid..hi] is sorted
                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.search(new int[]{4, 5, 6, 7, 0, 1, 2}, 0), 4);
        check(s.search(new int[]{4, 5, 6, 7, 0, 1, 2}, 3), -1);
        check(s.search(new int[]{1}, 0), -1);
        check(s.search(new int[]{3, 1}, 1), 1);
        check(s.search(new int[]{5, 1, 3}, 5), 0);
        check(s.search(new int[]{1, 2, 3, 4, 5}, 4), 3);
        System.out.println("All tests passed");
    }
}
