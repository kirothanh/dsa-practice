import java.util.*;

public class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (nums[i] > 0) break;                              // all remaining are positive
            if (i > 0 && nums[i] == nums[i - 1]) continue;       // same first value → same triplets
            int l = i + 1, r = nums.length - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum < 0) l++;
                else if (sum > 0) r--;
                else {
                    res.add(List.of(nums[i], nums[l], nums[r]));
                    l++;
                    while (l < r && nums[l] == nums[l - 1]) l++; // skip duplicate second values
                }
            }
        }
        return res;
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.threeSum(new int[]{-1, 0, 1, 2, -1, -4}).toString(), "[[-1, -1, 2], [-1, 0, 1]]");
        check(s.threeSum(new int[]{0, 1, 1}).toString(), "[]");
        check(s.threeSum(new int[]{0, 0, 0, 0}).toString(), "[[0, 0, 0]]");
        check(s.threeSum(new int[]{-2, 0, 0, 2, 2}).toString(), "[[-2, 0, 2]]");
        System.out.println("All tests passed");
    }
}
