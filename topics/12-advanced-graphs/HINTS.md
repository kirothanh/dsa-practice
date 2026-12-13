# Hints: Advanced Graphs

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="332"></a>
### 332. Reconstruct Itinerary  🔴 ⭐

[LeetCode](https://leetcode.com/problems/reconstruct-itinerary/)

<details><summary>1 · Pattern</summary>

Eulerian path with Hierholzer's algorithm.

</details>

<details><summary>2 · Key idea</summary>

Sort destinations; DFS consuming edges; add the airport to the route AFTER its edges are used, then reverse.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
adj[from] = sorted dests (as a queue); dfs(a): while adj[a]: dfs(adj[a].pop_smallest); route.add(a); return reverse(route)
```

</details>

<a id="1584"></a>
### 1584. Min Cost to Connect All Points  🟡 ⭐

[LeetCode](https://leetcode.com/problems/min-cost-to-connect-all-points/) · [reference solution](solved/1584-min-cost-to-connect-all-points/)

<details><summary>1 · Pattern</summary>

Minimum spanning tree on a complete graph (Prim's).

</details>

<details><summary>2 · Key idea</summary>

Prim: grow the tree from one point; always add the cheapest edge leaving the tree.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dist[i]=inf; dist[0]=0; repeat n: pick unvisited u with min dist (O(n^2)) or via heap; cost+=dist[u]; relax all v with manhattan(u,v)
```

</details>

<a id="743"></a>
### 743. Network Delay Time  🟡 ⭐

[LeetCode](https://leetcode.com/problems/network-delay-time/) · [reference solution](solved/0743-network-delay-time/)

<details><summary>1 · Pattern</summary>

Dijkstra from k.

</details>

<details><summary>2 · Key idea</summary>

The answer is the largest shortest-path distance; -1 if a node is unreachable.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pq=[(0,k)]; while pq: (d,u)=pop; if u visited continue; mark; for (v,w): if d+w<dist[v]: push; return max dist
```

</details>

<a id="778"></a>
### 778. Swim in Rising Water  🔴 ⭐

[LeetCode](https://leetcode.com/problems/swim-in-rising-water/)

<details><summary>1 · Pattern</summary>

Dijkstra variant: path cost = max height on the path.

</details>

<details><summary>2 · Key idea</summary>

Always expand the lowest-elevation reachable cell (min-heap by max-so-far).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pq=[(grid[0][0],0,0)]; pop (t,r,c); if goal return t; push neighbours with max(t, grid[nr][nc])
```

</details>

<a id="269"></a>
### 269. Alien Dictionary  🔴 ⭐

[LeetCode](https://leetcode.com/problems/alien-dictionary/)

<details><summary>1 · Pattern</summary>

Build letter edges from adjacent words, then topological sort.

</details>

<details><summary>2 · Key idea</summary>

The first differing character of two adjacent words gives an edge a -> b. A word followed by its own prefix is invalid.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for each adjacent pair: find first diff -> edge; invalid if w1 longer and w2 is prefix; topo sort; cycle -> ''
```

</details>

<a id="787"></a>
### 787. Cheapest Flights Within K Stops  🟡 ⭐

[LeetCode](https://leetcode.com/problems/cheapest-flights-within-k-stops/)

<details><summary>1 · Pattern</summary>

Bellman-Ford limited to k+1 rounds.

</details>

<details><summary>2 · Key idea</summary>

Each round relaxes every edge using a COPY of the previous round's distances, so a round adds at most one edge.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dist[src]=0; repeat k+1: tmp=copy(dist); for (u,v,w): if dist[u]+w<tmp[v]: tmp[v]=dist[u]+w; dist=tmp
```

</details>

<a id="1514"></a>
### 1514. Path with Maximum Probability  🟡 ➕

[LeetCode](https://leetcode.com/problems/path-with-maximum-probability/)

<details><summary>1 · Pattern</summary>

Dijkstra with a MAX-heap and multiplication.

</details>

<details><summary>2 · Key idea</summary>

Probabilities in [0,1] only shrink along a path, so the greedy argument still holds.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pq=[(1,start)]; pop max; for (v,p): if prob*p > best[v]: update, push
```

</details>

<a id="1631"></a>
### 1631. Path With Minimum Effort  🟡 ➕

[LeetCode](https://leetcode.com/problems/path-with-minimum-effort/)

<details><summary>1 · Pattern</summary>

Dijkstra where path cost = max absolute step.

</details>

<details><summary>2 · Key idea</summary>

Same as Swim in Rising Water with edge weights |h1 - h2|.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pq by effort; new = max(effort, |h[u]-h[v]|); relax if smaller
```

</details>

<a id="1334"></a>
### 1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance  🟡 🎁

[LeetCode](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/)

<details><summary>1 · Pattern</summary>

All-pairs shortest paths: Floyd-Warshall.

</details>

<details><summary>2 · Key idea</summary>

n <= 100 so O(n^3) is fine. Count reachable cities within the threshold; prefer the larger index on ties.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for k: for i: for j: d[i][j]=min(d[i][j], d[i][k]+d[k][j])
```

</details>

<a id="1976"></a>
### 1976. Number of Ways to Arrive at Destination  🟡 🎁

[LeetCode](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/)

<details><summary>1 · Pattern</summary>

Dijkstra + counting shortest paths.

</details>

<details><summary>2 · Key idea</summary>

If you find a strictly shorter path reset ways[v]=ways[u]; if equal add ways[u].

</details>

<details><summary>3 · Pseudo-code</summary>

```text
on relax: if nd<dist[v]: dist=nd; ways[v]=ways[u]; push; elif nd==dist[v]: ways[v]+=ways[u] (mod)
```

</details>

<a id="2290"></a>
### 2290. Minimum Obstacle Removal to Reach Corner  🔴 🎁

[LeetCode](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/)

<details><summary>1 · Pattern</summary>

0-1 BFS with a deque.

</details>

<details><summary>2 · Key idea</summary>

Moving into an empty cell costs 0 (push front), into an obstacle costs 1 (push back).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
deque=[(0,0)]; pop front; for nb: w=grid[nb]; if dist+w<best: update; w==0 ? pushFront : pushBack
```

</details>

<a id="1489"></a>
### 1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree  🔴 🎁

[LeetCode](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/)

<details><summary>1 · Pattern</summary>

Run Kruskal with an edge excluded / forced.

</details>

<details><summary>2 · Key idea</summary>

Critical: excluding it increases MST weight (or disconnects). Pseudo: forcing it keeps the same weight.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
base=mst(); for e: if mst(skip=e)>base critical; elif mst(force=e)==base pseudo
```

</details>

<a id="1192"></a>
### 1192. Critical Connections in a Network  🔴 🎁

[LeetCode](https://leetcode.com/problems/critical-connections-in-a-network/)

<details><summary>1 · Pattern</summary>

Tarjan's bridge finding (discovery time + low-link).

</details>

<details><summary>2 · Key idea</summary>

Edge (u,v) is a bridge if low[v] > disc[u]: v's subtree can't reach u or above without it.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(u,parent): disc=low=time++; for v: if v==parent continue; if !disc[v]: dfs; low[u]=min(low[u],low[v]); if low[v]>disc[u] bridge; else low[u]=min(low[u],disc[v])
```

</details>
