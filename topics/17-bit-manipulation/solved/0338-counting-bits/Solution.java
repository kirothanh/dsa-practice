import java.util.*;

public class Solution {
    public int[] countBits(int n) {
        int[] bits = new int[n + 1];
        for (int i = 1; i <= n; i++)
            bits[i] = bits[i >> 1] + (i & 1);     // shift off the last bit, add it back if it was 1
        return bits;
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(Arrays.toString(s.countBits(2)), "[0, 1, 1]");
        check(Arrays.toString(s.countBits(5)), "[0, 1, 1, 2, 1, 2]");
        check(Arrays.toString(s.countBits(0)), "[0]");
        int[] big = s.countBits(1000);
        for (int i = 0; i <= 1000; i++) if (big[i] != Integer.bitCount(i)) throw new AssertionError("i = " + i);
        System.out.println("All tests passed");
    }
}
