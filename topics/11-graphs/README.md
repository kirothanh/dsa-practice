# 11 · Graphs

[Roadmap](../../README.md) · ← [Backtracking](../10-backtracking/README.md) · next → [Advanced Graphs](../12-advanced-graphs/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Grid DFS/BFS: Number of Islands](https://kirothanh.github.io/dsa-practice/viz.html?id=grid-islands) · ▶ [BFS vs DFS](https://kirothanh.github.io/dsa-practice/viz.html?id=graph-traversal) · ▶ [Topological sort](https://kirothanh.github.io/dsa-practice/viz.html?id=topo-sort) · ▶ [Union-Find](https://kirothanh.github.io/dsa-practice/viz.html?id=union-find)

**Big idea:** a graph is **things (nodes) + relationships (edges)**. Almost every graph problem is a traversal (DFS or BFS) with a **visited set**,
plus one of three specialised tools: **BFS for shortest unweighted paths**, **topological sort for dependencies**, **Union-Find for connectivity**.

---

## 1. Representations

```mermaid
graph LR
    0 --- 1
    0 --- 2
    1 --- 3
    2 --- 3
    3 --- 4
```

| Representation | Looks like | Use when |
|---|---|---|
| **Adjacency list** | `adj[0] = [1, 2]`, `adj[1] = [0, 3]`, … | almost always (O(V + E) space) |
| Edge list | `[[0,1],[0,2],[1,3],[2,3],[3,4]]` | input format; Kruskal / Union-Find |
| Adjacency matrix | `m[i][j] = 1` | dense graphs, small V (Number of Provinces) |
| **Implicit grid** | cell `(r, c)` ↔ 4 neighbours | islands, rotting oranges, mazes |

```java
List<List<Integer>> adj = new ArrayList<>();
for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }   // undirected: both ways
```

**Directed vs undirected**, **weighted vs unweighted**, **cyclic vs acyclic (DAG)**, **connected vs disconnected**: check which one you have; it decides the algorithm.

## 2. DFS and BFS

```text
start = 0                    BFS (queue): rings of distance        DFS (stack/recursion): go deep first
    0                        0 | 1 2 | 3 4 5 | 7 6                 0 1 3 7 4 6 5 2
   / \
  1   2                      ✔ shortest path in edges              ✔ connectivity, cycles, topo order,
 / \   \                     ✔ "minimum steps / minutes"            ✔ backtracking, components
3   4   5
|    \ /
7     6
```
▶ [Compare BFS and DFS on the same graph](https://kirothanh.github.io/dsa-practice/viz.html?id=graph-traversal)

```java
// BFS with distances
int[] dist = new int[n]; Arrays.fill(dist, -1);
Deque<Integer> q = new ArrayDeque<>();
q.offer(src); dist[src] = 0;
while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) {
        if (dist[v] != -1) continue;       // visited
        dist[v] = dist[u] + 1;             // mark when ENQUEUING, not when polling
        q.offer(v);
    }
}

// DFS (recursive)
void dfs(int u, boolean[] seen) {
    seen[u] = true;
    for (int v : adj.get(u)) if (!seen[v]) dfs(v, seen);
}
```
Both are **O(V + E)**.

## 3. Grids are graphs
```text
grid = 1 1 0 0 0          dirs = {(1,0), (-1,0), (0,1), (0,-1)}
       1 1 0 1 0
       0 0 1 0 0          scan every cell; unvisited '1' → new island → flood-fill it
       0 0 0 1 1          answer: 4 islands
```
▶ [Number of Islands with DFS or BFS](https://kirothanh.github.io/dsa-practice/viz.html?id=grid-islands)

```java
int[][] DIRS = {{1,0},{-1,0},{0,1},{0,-1}};
void flood(char[][] g, int r, int c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';                                     // mark visited in place
    for (int[] d : DIRS) flood(g, r + d[0], c + d[1]);
}
```

**Multi-source BFS:** put *all* starting cells in the queue at distance 0 (all rotten oranges, all gates). Each BFS layer is one minute/step.
**Reverse thinking:** "which cells can reach the ocean?" → BFS/DFS *from* the ocean border going uphill (Pacific Atlantic); "which O's are surrounded?" → mark the border-connected ones first.

## 4. Topological sort (dependencies, DAGs)

Courses with prerequisites `a → b` ("take a before b"). A valid order exists **iff there's no cycle**.

```text
0 → 1 → 3 → 4          Kahn's algorithm (BFS on in-degrees):
 \       ↑   ↑          1. in-degree = number of incoming edges
  → 2 ───┘   │          2. queue all nodes with in-degree 0
     \       │          3. pop u, output it, decrement in-degree of its neighbours;
      → 5 ───┘             push any that hit 0
order: 0 1 2 3 5 4      4. output size < n  ⇒ cycle
```
▶ [Kahn's algorithm, including the cycle case](https://kirothanh.github.io/dsa-practice/viz.html?id=topo-sort)

DFS alternative: 3 colours (white = unvisited, gray = on the current path, black = done). Meeting a **gray** node = cycle. Post-order reversed = topological order.

## 5. Union-Find (Disjoint Set Union)

Answers "are `a` and `b` connected?" and merges components in almost O(1).
```java
int[] parent, rank;
int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }  // path compression
boolean union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;              // already connected → this edge closes a cycle
    if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
    parent[rb] = ra;                         // union by rank
    if (rank[ra] == rank[rb]) rank[ra]++;
    return true;
}
```
```text
union(0,1) union(2,3) union(1,3)        find(3) with path compression:
    0         2            0              3 → 2 → 0   becomes   3 → 0
    |         |          /   \
    1         3         1     2
                              |
                              3
```
▶ [Union-Find visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=union-find)

Use it for: number of components, Redundant Connection, Graph Valid Tree (`edges == n - 1` and no cycle), Accounts Merge, Kruskal's MST.

## 6. Choosing the tool

| Question | Tool |
|---|---|
| count / explore regions, flood fill | DFS or BFS |
| fewest steps / minutes / moves (unweighted) | **BFS** (multi-source if many starts) |
| order with prerequisites, detect cycle in a directed graph | **topological sort** |
| connectivity under edge additions, cycle in an undirected graph | **Union-Find** |
| two-colouring / bipartite | BFS/DFS with colours |
| weighted shortest path | → [Advanced Graphs](../12-advanced-graphs/README.md) (Dijkstra) |

## 7. Pitfalls
* Mark visited **when you enqueue**, not when you dequeue, or nodes get queued many times.
* Graphs may be **disconnected**: loop over every node and start a traversal from each unvisited one.
* Undirected graphs: add both directions; when detecting cycles with DFS, don't count the edge back to the parent.
* Recursive DFS on a 300×300 grid can reach depth 90 000: Java may overflow the default stack; use BFS or an explicit stack if needed.
* Word Ladder & co: generate neighbours smartly (wildcard buckets), and remove words from the dictionary once visited.

## 8. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| adjacency list | `List<List<Integer>> adj` | `const adj = Array.from({length: n}, () => [])` | `adj = [[] for _ in range(n)]` or `defaultdict(list)` |
| queue | `ArrayDeque`: `offer`, `poll` | array + head index: `q[head++]` | `deque`: `append`, `popleft` |
| visited grid | `boolean[][] seen = new boolean[R][C]` | `Array.from({length: R}, () => new Array(C).fill(false))` | `[[False]*C for _ in range(R)]` |
| directions | `int[][] D = {{1,0},{-1,0},{0,1},{0,-1}}` | `const D = [[1,0],[-1,0],[0,1],[0,-1]]` | `D = [(1,0),(-1,0),(0,1),(0,-1)]` |
| fill array | `Arrays.fill(dist, -1)` | `new Array(n).fill(-1)` | `[-1] * n` |
| encode cell as key | `r * C + c` | `` `${r},${c}` `` or `r * C + c` | `(r, c)` tuple |

## 9. Study order
Flood Fill → **Number of Islands** → Max Area of Island → Clone Graph → **Rotting Oranges** (multi-source BFS) → Walls and Gates →
Pacific Atlantic → Surrounded Regions → **Course Schedule** → Course Schedule II → Number of Provinces → **Redundant Connection** (Union-Find) →
Graph Valid Tree → Connected Components → Word Ladder.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 200 | [Number of Islands](https://leetcode.com/problems/number-of-islands/) | 🟡 Medium | ⭐ | [💡](HINTS.md#200) | [stub](practice/0200-number-of-islands/) | [✅ Java · JS · Python](solved/0200-number-of-islands/) |
| 695 | [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) | 🟡 Medium | ⭐ | [💡](HINTS.md#695) | [stub](practice/0695-max-area-of-island/) |  |
| 133 | [Clone Graph](https://leetcode.com/problems/clone-graph/) | 🟡 Medium | ⭐ | [💡](HINTS.md#133) | [stub](practice/0133-clone-graph/) |  |
| 286 | [Walls and Gates](https://leetcode.com/problems/walls-and-gates/) 🔒 <sub>premium, free on [LintCode 663](https://www.lintcode.com/problem/663/)</sub> | 🟡 Medium | ⭐ | [💡](HINTS.md#286) | [stub](practice/0286-walls-and-gates/) |  |
| 994 | [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) | 🟡 Medium | ⭐ | [💡](HINTS.md#994) | [stub](practice/0994-rotting-oranges/) | [✅ Java · JS · Python](solved/0994-rotting-oranges/) |
| 417 | [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) | 🟡 Medium | ⭐ | [💡](HINTS.md#417) | [stub](practice/0417-pacific-atlantic-water-flow/) |  |
| 130 | [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/) | 🟡 Medium | ⭐ | [💡](HINTS.md#130) | [stub](practice/0130-surrounded-regions/) |  |
| 207 | [Course Schedule](https://leetcode.com/problems/course-schedule/) | 🟡 Medium | ⭐ | [💡](HINTS.md#207) | [stub](practice/0207-course-schedule/) | [✅ Java · JS · Python](solved/0207-course-schedule/) |
| 210 | [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | 🟡 Medium | ⭐ | [💡](HINTS.md#210) | [stub](practice/0210-course-schedule-ii/) |  |
| 261 | [Graph Valid Tree](https://leetcode.com/problems/graph-valid-tree/) 🔒 <sub>premium, free on [LintCode 178](https://www.lintcode.com/problem/178/)</sub> | 🟡 Medium | ⭐ | [💡](HINTS.md#261) | [stub](practice/0261-graph-valid-tree/) |  |
| 323 | [Number of Connected Components in an Undirected Graph](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) 🔒 <sub>premium, free on [LintCode 3651](https://www.lintcode.com/problem/3651/)</sub> | 🟡 Medium | ⭐ | [💡](HINTS.md#323) | [stub](practice/0323-number-of-connected-components-in-an-undirected-graph/) |  |
| 684 | [Redundant Connection](https://leetcode.com/problems/redundant-connection/) | 🟡 Medium | ⭐ | [💡](HINTS.md#684) | [stub](practice/0684-redundant-connection/) | [✅ Java · JS · Python](solved/0684-redundant-connection/) |
| 127 | [Word Ladder](https://leetcode.com/problems/word-ladder/) | 🔴 Hard | ⭐ | [💡](HINTS.md#127) | [stub](practice/0127-word-ladder/) |  |
| 733 | [Flood Fill](https://leetcode.com/problems/flood-fill/) | 🟢 Easy | ➕ | [💡](HINTS.md#733) | [stub](practice/0733-flood-fill/) |  |
| 463 | [Island Perimeter](https://leetcode.com/problems/island-perimeter/) | 🟢 Easy | 🎁 | [💡](HINTS.md#463) | [stub](practice/0463-island-perimeter/) |  |
| 997 | [Find the Town Judge](https://leetcode.com/problems/find-the-town-judge/) | 🟢 Easy | ➕ | [💡](HINTS.md#997) | [stub](practice/0997-find-the-town-judge/) |  |
| 1971 | [Find if Path Exists in Graph](https://leetcode.com/problems/find-if-path-exists-in-graph/) | 🟢 Easy | 🎁 | [💡](HINTS.md#1971) | [stub](practice/1971-find-if-path-exists-in-graph/) |  |
| 1020 | [Number of Enclaves](https://leetcode.com/problems/number-of-enclaves/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1020) | [stub](practice/1020-number-of-enclaves/) |  |
| 1091 | [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) | 🟡 Medium | ➕ | [💡](HINTS.md#1091) | [stub](practice/1091-shortest-path-in-binary-matrix/) |  |
| 547 | [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) | 🟡 Medium | ➕ | [💡](HINTS.md#547) | [stub](practice/0547-number-of-provinces/) |  |
| 785 | [Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) | 🟡 Medium | 🎁 | [💡](HINTS.md#785) | [stub](practice/0785-is-graph-bipartite/) |  |
| 1905 | [Count Sub Islands](https://leetcode.com/problems/count-sub-islands/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1905) | [stub](practice/1905-count-sub-islands/) |  |
| 399 | [Evaluate Division](https://leetcode.com/problems/evaluate-division/) | 🟡 Medium | 🎁 | [💡](HINTS.md#399) | [stub](practice/0399-evaluate-division/) |  |
| 752 | [Open the Lock](https://leetcode.com/problems/open-the-lock/) | 🟡 Medium | ➕ | [💡](HINTS.md#752) | [stub](practice/0752-open-the-lock/) |  |
| 1466 | [Reorder Routes to Make All Paths Lead to the City Zero](https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1466) | [stub](practice/1466-reorder-routes-to-make-all-paths-lead-to-the-city-zero/) |  |
| 721 | [Accounts Merge](https://leetcode.com/problems/accounts-merge/) | 🟡 Medium | 🎁 | [💡](HINTS.md#721) | [stub](practice/0721-accounts-merge/) |  |
| 802 | [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) | 🟡 Medium | 🎁 | [💡](HINTS.md#802) | [stub](practice/0802-find-eventual-safe-states/) |  |

**27 problems**: ⭐ NeetCode 150 (13) · ➕ core extra (5) · 🎁 bonus (9). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
