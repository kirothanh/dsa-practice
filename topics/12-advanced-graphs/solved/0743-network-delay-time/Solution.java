import java.util.*;

public class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});

        int[] dist = new int[n + 1];
        Arrays.fill(dist, -1);                                       // -1 = not finalised
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));  // {distance, node}
        pq.offer(new int[]{0, k});
        int done = 0, last = 0;
        while (!pq.isEmpty()) {
            int[] top = pq.poll();
            int d = top[0], u = top[1];
            if (dist[u] != -1) continue;                             // stale entry
            dist[u] = d;
            done++;
            last = d;                                                // pops come out in increasing d
            for (int[] e : adj.get(u))
                if (dist[e[0]] == -1) pq.offer(new int[]{d + e[1], e[0]});
        }
        return done == n ? last : -1;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.networkDelayTime(new int[][]{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}}, 4, 2), 2);
        check(s.networkDelayTime(new int[][]{{1, 2, 1}}, 2, 1), 1);
        check(s.networkDelayTime(new int[][]{{1, 2, 1}}, 2, 2), -1);
        check(s.networkDelayTime(new int[][]{{1, 2, 4}, {1, 3, 1}, {3, 2, 1}}, 3, 1), 2);  // longer path is cheaper
        System.out.println("All tests passed");
    }
}
