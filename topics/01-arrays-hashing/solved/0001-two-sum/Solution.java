import java.util.*;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();      // value -> index
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};
            seen.put(nums[i], i);                           // insert AFTER the check
        }
        return new int[0];
    }

    // ---------------------------------------------------------------- tests: java Solution.java
    static void check(String got, String want) {
        if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want);
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(Arrays.toString(s.twoSum(new int[]{2, 7, 11, 15}, 9)), "[0, 1]");
        check(Arrays.toString(s.twoSum(new int[]{3, 2, 4}, 6)), "[1, 2]");
        check(Arrays.toString(s.twoSum(new int[]{3, 3}, 6)), "[0, 1]");
        check(Arrays.toString(s.twoSum(new int[]{-3, 4, 3, 90}, 0)), "[0, 2]");
        System.out.println("All tests passed");
    }
}
