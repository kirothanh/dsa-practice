import java.util.*;

public class Solution {
    public int minCostConnectPoints(int[][] points) {
        int n = points.length, cost = 0;
        int[] dist = new int[n];                      // cheapest edge from the tree to each point
        boolean[] inTree = new boolean[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        for (int iter = 0; iter < n; iter++) {
            int u = -1;
            for (int v = 0; v < n; v++)               // pick the closest point not in the tree
                if (!inTree[v] && (u == -1 || dist[v] < dist[u])) u = v;
            inTree[u] = true;
            cost += dist[u];
            for (int v = 0; v < n; v++) {             // relax edges from the new tree vertex
                if (inTree[v]) continue;
                int d = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
                dist[v] = Math.min(dist[v], d);
            }
        }
        return cost;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.minCostConnectPoints(new int[][]{{0, 0}, {2, 2}, {3, 10}, {5, 2}, {7, 0}}), 20);
        check(s.minCostConnectPoints(new int[][]{{3, 12}, {-2, 5}, {-4, 1}}), 18);
        check(s.minCostConnectPoints(new int[][]{{0, 0}}), 0);
        check(s.minCostConnectPoints(new int[][]{{0, 0}, {1, 1}, {1, 0}, {-1, 1}}), 4);
        System.out.println("All tests passed");
    }
}
