import java.util.*;

public class Solution {
    private int[] parent, size;

    public int[] findRedundantConnection(int[][] edges) {
        int n = edges.length;
        parent = new int[n + 1];
        size = new int[n + 1];
        for (int i = 0; i <= n; i++) { parent[i] = i; size[i] = 1; }
        for (int[] e : edges)
            if (!union(e[0], e[1])) return e;            // already connected → this edge closes a cycle
        return new int[0];
    }

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];               // path compression (halving)
            x = parent[x];
        }
        return x;
    }

    private boolean union(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (size[ra] < size[rb]) { int t = ra; ra = rb; rb = t; }
        parent[rb] = ra;                                 // smaller tree under larger
        size[ra] += size[rb];
        return true;
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(Arrays.toString(s.findRedundantConnection(new int[][]{{1, 2}, {1, 3}, {2, 3}})), "[2, 3]");
        check(Arrays.toString(s.findRedundantConnection(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}})), "[1, 4]");
        check(Arrays.toString(s.findRedundantConnection(new int[][]{{3, 4}, {1, 2}, {2, 4}, {3, 5}, {2, 5}})), "[2, 5]");
        System.out.println("All tests passed");
    }
}
