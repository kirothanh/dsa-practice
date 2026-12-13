import java.util.*;

public class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[numCourses];
        for (int[] p : prerequisites) {            // [a, b]: b must come before a → edge b → a
            adj.get(p[1]).add(p[0]);
            indeg[p[0]]++;
        }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.offer(i);
        int taken = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            taken++;
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);
        }
        return taken == numCourses;                // courses on a cycle are never taken
    }

    static void check(boolean got, boolean want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.canFinish(2, new int[][]{{1, 0}}), true);
        check(s.canFinish(2, new int[][]{{1, 0}, {0, 1}}), false);
        check(s.canFinish(4, new int[][]{{1, 0}, {2, 0}, {3, 1}, {3, 2}}), true);
        check(s.canFinish(3, new int[][]{{0, 1}, {1, 2}, {2, 0}}), false);
        check(s.canFinish(1, new int[][]{}), true);
        System.out.println("All tests passed");
    }
}
