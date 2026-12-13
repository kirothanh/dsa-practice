public class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 0;
        for (int p : piles) hi = Math.max(hi, p);
        while (lo < hi) {                       // find the first k where canFinish is true
            int k = lo + (hi - lo) / 2;
            if (hours(piles, k) <= h) hi = k;   // k works → answer is k or smaller
            else lo = k + 1;                    // too slow
        }
        return lo;
    }

    private long hours(int[] piles, int k) {
        long total = 0;                          // can exceed int for big inputs
        for (int p : piles) total += (p + k - 1) / k;  // ceil(p / k)
        return total;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.minEatingSpeed(new int[]{3, 6, 7, 11}, 8), 4);
        check(s.minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5), 30);
        check(s.minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6), 23);
        check(s.minEatingSpeed(new int[]{1000000000}, 2), 500000000);
        System.out.println("All tests passed");
    }
}
