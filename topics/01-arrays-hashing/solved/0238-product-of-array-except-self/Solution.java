import java.util.*;

public class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        int prefix = 1;
        for (int i = 0; i < n; i++) {        // res[i] = product of nums[0..i-1]
            res[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {   // multiply in product of nums[i+1..n-1]
            res[i] *= suffix;
            suffix *= nums[i];
        }
        return res;
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(Arrays.toString(s.productExceptSelf(new int[]{1, 2, 3, 4})), "[24, 12, 8, 6]");
        check(Arrays.toString(s.productExceptSelf(new int[]{-1, 1, 0, -3, 3})), "[0, 0, 9, 0, 0]");
        check(Arrays.toString(s.productExceptSelf(new int[]{2, 3})), "[3, 2]");
        System.out.println("All tests passed");
    }
}
