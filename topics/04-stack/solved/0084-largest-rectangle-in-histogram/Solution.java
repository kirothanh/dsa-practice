import java.util.*;

public class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length, best = 0;
        Deque<Integer> st = new ArrayDeque<>();              // indices, heights increasing
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];               // sentinel flushes the stack
            while (!st.isEmpty() && h < heights[st.peek()]) {
                int height = heights[st.pop()];
                int left = st.isEmpty() ? -1 : st.peek();    // previous smaller bar
                best = Math.max(best, height * (i - left - 1));
            }
            st.push(i);
        }
        return best;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}), 10);
        check(s.largestRectangleArea(new int[]{2, 4}), 4);
        check(s.largestRectangleArea(new int[]{1, 1, 1, 1}), 4);
        check(s.largestRectangleArea(new int[]{6, 2, 5, 4, 5, 1, 6}), 12);
        check(s.largestRectangleArea(new int[]{5}), 5);
        System.out.println("All tests passed");
    }
}
