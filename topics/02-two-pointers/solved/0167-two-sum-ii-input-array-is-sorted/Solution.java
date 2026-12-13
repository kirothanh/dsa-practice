import java.util.*;

public class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int l = 0, r = numbers.length - 1;
        while (l < r) {
            int sum = numbers[l] + numbers[r];
            if (sum == target) return new int[]{l + 1, r + 1};
            if (sum < target) l++;     // need a bigger sum
            else r--;                  // need a smaller sum
        }
        return new int[0];
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(Arrays.toString(s.twoSum(new int[]{2, 7, 11, 15}, 9)), "[1, 2]");
        check(Arrays.toString(s.twoSum(new int[]{2, 3, 4}, 6)), "[1, 3]");
        check(Arrays.toString(s.twoSum(new int[]{-1, 0}, -1)), "[1, 2]");
        check(Arrays.toString(s.twoSum(new int[]{1, 3, 4, 6, 8, 11, 15}, 14)), "[2, 6]");
        System.out.println("All tests passed");
    }
}
