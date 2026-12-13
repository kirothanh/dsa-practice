import java.util.*;

public class Solution {
    public int[] dailyTemperatures(int[] temps) {
        int n = temps.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();           // indices, temperatures decreasing
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && temps[i] > temps[st.peek()]) {
                int j = st.pop();
                ans[j] = i - j;                           // i is j's next warmer day
            }
            st.push(i);
        }
        return ans;                                       // remaining indices keep 0
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(Arrays.toString(s.dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73})), "[1, 1, 4, 2, 1, 1, 0, 0]");
        check(Arrays.toString(s.dailyTemperatures(new int[]{30, 40, 50, 60})), "[1, 1, 1, 0]");
        check(Arrays.toString(s.dailyTemperatures(new int[]{30, 60, 90})), "[1, 1, 0]");
        check(Arrays.toString(s.dailyTemperatures(new int[]{50, 50, 50})), "[0, 0, 0]");
        System.out.println("All tests passed");
    }
}
