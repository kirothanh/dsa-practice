# 12 · Advanced Graphs

[Roadmap](../../README.md) · ← [Graphs](../11-graphs/README.md) · next → [1-D DP](../13-1d-dp/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Dijkstra with a min-heap](https://kirothanh.github.io/dsa-practice/viz.html?id=dijkstra) · ▶ [Kruskal's MST](https://kirothanh.github.io/dsa-practice/viz.html?id=kruskal)

**Big idea:** once edges have **weights**, BFS's "number of edges" is no longer the cost. Use **Dijkstra** (non-negative weights),
**Bellman-Ford** (edge-count limits or negative weights), **Floyd-Warshall** (all pairs, small n) and **Prim/Kruskal** (minimum spanning tree).

---

## 1. Shortest paths: which algorithm?

| Situation | Algorithm | Complexity |
|---|---|---|
| unweighted (all edges cost 1) | BFS | O(V + E) |
| weights 0 or 1 | 0-1 BFS (deque: 0-edges to the front) | O(V + E) |
| non-negative weights, single source | **Dijkstra** (min-heap) | O((V + E) log V) |
| at most k edges / negative weights | **Bellman-Ford** (k rounds of relaxing every edge) | O(k · E) |
| all pairs, V ≤ ~400 | Floyd-Warshall | O(V³) |

## 2. Dijkstra

**Relaxation:** if going through `u` is cheaper, update: `if dist[u] + w < dist[v]: dist[v] = dist[u] + w`.

```text
edges: 0-1:4  0-2:1  2-1:2  1-3:1  2-3:5  3-4:3          source = 0

pop (0,0)  0 is final = 0   relax 1 → 4, 2 → 1               heap: (1,2) (4,1)
pop (1,2)  2 is final = 1   relax 1 → 1+2 = 3 (< 4), 3 → 6   heap: (3,1) (4,1) (6,3)
pop (3,1)  1 is final = 3   relax 3 → 3+1 = 4 (< 6)          heap: (4,1) (4,3) (6,3)
pop (4,1)  stale: 1 is already final → skip
pop (4,3)  3 is final = 4   relax 4 → 7                      heap: (6,3) (7,4)
pop (6,3)  stale → skip
pop (7,4)  4 is final = 7                                    dist = [0, 3, 1, 4, 7]
```
Why it's correct: when the smallest tentative distance `d` is popped, every other route must pass through a node with distance ≥ `d`,
and weights are non-negative, so nothing can beat `d` later. (Negative edges break this argument.)
▶ [Watch dist[] and the heap evolve](https://kirothanh.github.io/dsa-practice/viz.html?id=dijkstra)

```java
// adj.get(u) = list of int[]{v, w}
int[] dist = new int[n]; Arrays.fill(dist, Integer.MAX_VALUE);
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));   // {dist, node}
dist[src] = 0; pq.offer(new int[]{0, src});
while (!pq.isEmpty()) {
    int[] top = pq.poll();
    int d = top[0], u = top[1];
    if (d > dist[u]) continue;                 // stale entry: u was already finalized with a shorter distance
    for (int[] e : adj.get(u)) {
        int v = e[0], w = e[1];
        if (d + w < dist[v]) { dist[v] = d + w; pq.offer(new int[]{dist[v], v}); }
    }
}
```
<details><summary>JavaScript / Python</summary>

```js
const dist = new Array(n).fill(Infinity); dist[src] = 0;
const pq = new MinHeap((a, b) => a[0] - b[0]);            // MinHeap from CHEATSHEET.md
pq.push([0, src]);
while (pq.size()) {
  const [d, u] = pq.pop();
  if (d > dist[u]) continue;
  for (const [v, w] of adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }
}
```
```python
import heapq
dist = [float('inf')] * n; dist[src] = 0
pq = [(0, src)]
while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue
    for v, w in adj[u]:
        if d + w < dist[v]:
            dist[v] = d + w
            heapq.heappush(pq, (dist[v], v))
```
</details>

**Variants that keep the same skeleton:**
* Path cost = **max** edge on the path (Swim in Rising Water, Path With Minimum Effort): replace `d + w` with `max(d, w)`.
* **Maximum probability**: max-heap and `d * p`.
* Counting shortest paths: on equal distance add `ways[u]` to `ways[v]`.

## 3. Bellman-Ford (with an edge budget)
Repeat **k + 1 times**: relax every edge, reading from a **copy** of last round's distances (so one round adds at most one edge).
```java
int[] dist = new int[n]; Arrays.fill(dist, INF); dist[src] = 0;
for (int i = 0; i <= k; i++) {
    int[] tmp = dist.clone();
    for (int[] f : flights) if (dist[f[0]] != INF && dist[f[0]] + f[2] < tmp[f[1]]) tmp[f[1]] = dist[f[0]] + f[2];
    dist = tmp;
}
```
That's exactly Cheapest Flights Within K Stops.

## 4. Minimum Spanning Tree
Connect all nodes with V-1 edges of minimum total weight.

```text
Kruskal: sort edges by weight, take each edge unless it creates a cycle (Union-Find says "already connected").
Prim:    grow one tree; repeatedly add the cheapest edge leaving the tree (min-heap, or O(V^2) array for dense graphs).
```
▶ [Kruskal step by step](https://kirothanh.github.io/dsa-practice/viz.html?id=kruskal)

Min Cost to Connect All Points is a **complete** graph (every pair is an edge, E ≈ V²/2): the O(V²) array version of Prim is the simplest and fastest.

## 5. Other classics in this section
* **Topological sort on letters** (Alien Dictionary): compare adjacent words; the first differing letter gives an edge.
* **Eulerian path** (Reconstruct Itinerary): Hierholzer's algorithm uses every edge once. DFS, append the node *after* its edges are used, then reverse.
* **Bridges** (Critical Connections): Tarjan's low-link: edge `(u, v)` is a bridge if `low[v] > disc[u]`.

## 6. How to recognize it
* "Minimum cost / time / effort" with weighted edges → Dijkstra (check: no negative weights).
* "At most k stops/edges" → Bellman-Ford with k+1 rounds (or BFS over `(node, stops)` states).
* "Connect all points / cities with minimum total cost" → MST.
* "Use every ticket/edge exactly once" → Eulerian path.

## 7. Pitfalls
* Dijkstra without the **stale-entry check** is still correct but slower; with negative weights it's simply wrong.
* `Integer.MAX_VALUE + w` overflows: check `dist[u] != INF` before adding, or use `long`.
* Bellman-Ford with k limits: relaxing in place (without the copy) lets a path use more than one edge per round.
* Read whether the graph is directed (Network Delay Time is directed!).

## 8. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| weighted adjacency | `List<List<int[]>> adj; adj.get(u).add(new int[]{v, w})` | `adj[u].push([v, w])` | `adj[u].append((v, w))` |
| min-heap of pairs | `new PriorityQueue<int[]>((a, b) -> Integer.compare(a[0], b[0]))` | `new MinHeap((a, b) => a[0] - b[0])` | `heapq` with tuples `(d, u)` |
| INF | `Integer.MAX_VALUE` / `Long.MAX_VALUE / 4` | `Infinity` | `float('inf')` |
| copy array | `dist.clone()` | `dist.slice()` | `dist[:]` |
| sort edges by weight | `Arrays.sort(edges, (a, b) -> a[2] - b[2])` | `edges.sort((a, b) => a[2] - b[2])` | `edges.sort(key=lambda e: e[2])` |
| Manhattan distance | `Math.abs(x1-x2) + Math.abs(y1-y2)` | same with `Math.abs` | `abs(x1-x2) + abs(y1-y2)` |

## 9. Study order
**Network Delay Time** (plain Dijkstra) → Path With Minimum Effort → Path with Maximum Probability → Swim in Rising Water →
Cheapest Flights Within K Stops (Bellman-Ford) → **Min Cost to Connect All Points** (MST) → Alien Dictionary → Reconstruct Itinerary.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 332 | [Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) | 🔴 Hard | ⭐ | [💡](HINTS.md#332) | [stub](practice/0332-reconstruct-itinerary/) |  |
| 1584 | [Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) | 🟡 Medium | ⭐ | [💡](HINTS.md#1584) | [stub](practice/1584-min-cost-to-connect-all-points/) | [✅ Java · JS · Python](solved/1584-min-cost-to-connect-all-points/) |
| 743 | [Network Delay Time](https://leetcode.com/problems/network-delay-time/) | 🟡 Medium | ⭐ | [💡](HINTS.md#743) | [stub](practice/0743-network-delay-time/) | [✅ Java · JS · Python](solved/0743-network-delay-time/) |
| 778 | [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) | 🔴 Hard | ⭐ | [💡](HINTS.md#778) | [stub](practice/0778-swim-in-rising-water/) |  |
| 269 | [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) 🔒 <sub>premium, free on [LintCode 892](https://www.lintcode.com/problem/892/)</sub> | 🔴 Hard | ⭐ | [💡](HINTS.md#269) | [stub](practice/0269-alien-dictionary/) |  |
| 787 | [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | 🟡 Medium | ⭐ | [💡](HINTS.md#787) | [stub](practice/0787-cheapest-flights-within-k-stops/) |  |
| 1514 | [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) | 🟡 Medium | ➕ | [💡](HINTS.md#1514) | [stub](practice/1514-path-with-maximum-probability/) |  |
| 1631 | [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) | 🟡 Medium | ➕ | [💡](HINTS.md#1631) | [stub](practice/1631-path-with-minimum-effort/) |  |
| 1334 | [Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1334) | [stub](practice/1334-find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) |  |
| 1976 | [Number of Ways to Arrive at Destination](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/) | 🟡 Medium | 🎁 | [💡](HINTS.md#1976) | [stub](practice/1976-number-of-ways-to-arrive-at-destination/) |  |
| 2290 | [Minimum Obstacle Removal to Reach Corner](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/) | 🔴 Hard | 🎁 | [💡](HINTS.md#2290) | [stub](practice/2290-minimum-obstacle-removal-to-reach-corner/) |  |
| 1489 | [Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) | 🔴 Hard | 🎁 | [💡](HINTS.md#1489) | [stub](practice/1489-find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) |  |
| 1192 | [Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/) | 🔴 Hard | 🎁 | [💡](HINTS.md#1192) | [stub](practice/1192-critical-connections-in-a-network/) |  |

**13 problems**: ⭐ NeetCode 150 (6) · ➕ core extra (2) · 🎁 bonus (5). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
