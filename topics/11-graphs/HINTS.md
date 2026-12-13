# Hints: Graphs

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="200"></a>
### 200. Number of Islands  🟡 ⭐

[LeetCode](https://leetcode.com/problems/number-of-islands/) · [reference solution](solved/0200-number-of-islands/)

<details><summary>1 · Pattern</summary>

Grid DFS/BFS flood fill.

</details>

<details><summary>2 · Key idea</summary>

Every time you find an unvisited '1', that is a new island: flood it so you never count it again.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for each cell: if '1': count++; dfs(r,c) which sets '0' and recurses into 4 neighbours
```

</details>

<a id="695"></a>
### 695. Max Area of Island  🟡 ⭐

[LeetCode](https://leetcode.com/problems/max-area-of-island/)

<details><summary>1 · Pattern</summary>

Flood fill returning the size.

</details>

<details><summary>2 · Key idea</summary>

dfs returns 1 + sum of dfs of neighbours.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(r,c): if out or 0 return 0; mark; return 1+dfs(4 dirs); best=max over cells
```

</details>

<a id="133"></a>
### 133. Clone Graph  🟡 ⭐

[LeetCode](https://leetcode.com/problems/clone-graph/)

<details><summary>1 · Pattern</summary>

DFS/BFS + map original -> clone.

</details>

<details><summary>2 · Key idea</summary>

The map doubles as the visited set and prevents infinite loops on cycles.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
clone(n): if n in map return map[n]; c=new Node(n.val); map[n]=c; for nb: c.neighbors.add(clone(nb)); return c
```

</details>

<a id="286"></a>
### 286. Walls and Gates  🟡 ⭐

[LeetCode](https://leetcode.com/problems/walls-and-gates/)

<details><summary>1 · Pattern</summary>

Multi-source BFS from all gates at once.

</details>

<details><summary>2 · Key idea</summary>

BFS layers = distance. Starting from every gate simultaneously gives each room its nearest gate.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
q = all gates; while q: (r,c)=pop; for nb: if room==INF: room=dist+1; push
```

</details>

<a id="994"></a>
### 994. Rotting Oranges  🟡 ⭐

[LeetCode](https://leetcode.com/problems/rotting-oranges/) · [reference solution](solved/0994-rotting-oranges/)

<details><summary>1 · Pattern</summary>

Multi-source BFS, one layer = one minute.

</details>

<details><summary>2 · Key idea</summary>

Start with all rotten oranges in the queue and count fresh ones; each layer rots neighbours.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
q=all rotten; while q and fresh: repeat size: rot 4 neighbours, fresh--, push; minutes++; return fresh==0 ? minutes : -1
```

</details>

<a id="417"></a>
### 417. Pacific Atlantic Water Flow  🟡 ⭐

[LeetCode](https://leetcode.com/problems/pacific-atlantic-water-flow/)

<details><summary>1 · Pattern</summary>

Reverse the flow: DFS uphill from each ocean's border.

</details>

<details><summary>2 · Key idea</summary>

Cells reachable from both oceans' borders (moving to >= heights) are the answer.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pac=dfs from top/left edges; atl=dfs from bottom/right edges; answer = pac AND atl
```

</details>

<a id="130"></a>
### 130. Surrounded Regions  🟡 ⭐

[LeetCode](https://leetcode.com/problems/surrounded-regions/)

<details><summary>1 · Pattern</summary>

Mark the 'O's connected to the border first.

</details>

<details><summary>2 · Key idea</summary>

Border-connected O's survive (mark them 'T'); every other O gets captured.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs from every border 'O' -> 'T'; then O->X and T->O
```

</details>

<a id="207"></a>
### 207. Course Schedule  🟡 ⭐

[LeetCode](https://leetcode.com/problems/course-schedule/) · [reference solution](solved/0207-course-schedule/)

<details><summary>1 · Pattern</summary>

Cycle detection in a directed graph (Kahn's BFS or 3-color DFS).

</details>

<details><summary>2 · Key idea</summary>

Possible iff there is no cycle iff topological sort processes every course.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
indeg; q=all indeg 0; while q: c=pop; taken++; for nxt: if --indeg[nxt]==0 push; return taken==n
```

</details>

<a id="210"></a>
### 210. Course Schedule II  🟡 ⭐

[LeetCode](https://leetcode.com/problems/course-schedule-ii/)

<details><summary>1 · Pattern</summary>

Same as Course Schedule but record the order.

</details>

<details><summary>2 · Key idea</summary>

The pop order of Kahn's algorithm is a valid topological order.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
Kahn's; order.add(c) on pop; return len(order)==n ? order : []
```

</details>

<a id="261"></a>
### 261. Graph Valid Tree  🟡 ⭐

[LeetCode](https://leetcode.com/problems/graph-valid-tree/)

<details><summary>1 · Pattern</summary>

A tree has exactly n-1 edges and is connected (no cycles).

</details>

<details><summary>2 · Key idea</summary>

Union-Find: if an edge joins two nodes already connected, there is a cycle.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if len(edges)!=n-1 return false; for (a,b): if !union(a,b) return false; return true
```

</details>

<a id="323"></a>
### 323. Number of Connected Components in an Undirected Graph  🟡 ⭐

[LeetCode](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/)

<details><summary>1 · Pattern</summary>

Union-Find (or DFS from every unvisited node).

</details>

<details><summary>2 · Key idea</summary>

Start with n components; each successful union reduces the count by one.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
comps=n; for (a,b): if union(a,b) comps--; return comps
```

</details>

<a id="684"></a>
### 684. Redundant Connection  🟡 ⭐

[LeetCode](https://leetcode.com/problems/redundant-connection/) · [reference solution](solved/0684-redundant-connection/)

<details><summary>1 · Pattern</summary>

Union-Find: the first edge whose endpoints are already connected.

</details>

<details><summary>2 · Key idea</summary>

Adding an edge between two nodes in the same component closes a cycle.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for (a,b) in edges: if find(a)==find(b) return [a,b]; union(a,b)
```

</details>

<a id="127"></a>
### 127. Word Ladder  🔴 ⭐

[LeetCode](https://leetcode.com/problems/word-ladder/)

<details><summary>1 · Pattern</summary>

BFS over words; neighbours differ by one letter.

</details>

<details><summary>2 · Key idea</summary>

Use wildcard patterns ('h*t') as buckets to find neighbours fast.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
patterns map 'h*t' -> words; BFS from begin; level count; return level when endWord is popped
```

</details>

<a id="733"></a>
### 733. Flood Fill  🟢 ➕

[LeetCode](https://leetcode.com/problems/flood-fill/)

<details><summary>1 · Pattern</summary>

Grid DFS from the start pixel.

</details>

<details><summary>2 · Key idea</summary>

Recolour every 4-connected pixel with the original colour. Watch out when newColor == original.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if img[sr][sc]==color return; dfs(r,c): if out or img!=orig return; img=color; 4 dirs
```

</details>

<a id="463"></a>
### 463. Island Perimeter  🟢 🎁

[LeetCode](https://leetcode.com/problems/island-perimeter/)

<details><summary>1 · Pattern</summary>

Count edges: each land cell adds 4, minus 2 per shared side.

</details>

<details><summary>2 · Key idea</summary>

Only check up and left neighbours to count each shared side once.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for land: p+=4; if up is land p-=2; if left is land p-=2
```

</details>

<a id="997"></a>
### 997. Find the Town Judge  🟢 ➕

[LeetCode](https://leetcode.com/problems/find-the-town-judge/)

<details><summary>1 · Pattern</summary>

In-degree minus out-degree.

</details>

<details><summary>2 · Key idea</summary>

The judge is trusted by n-1 people and trusts nobody: score = n-1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for (a,b): score[a]--; score[b]++; return i with score[i]==n-1 or -1
```

</details>

<a id="1971"></a>
### 1971. Find if Path Exists in Graph  🟢 🎁

[LeetCode](https://leetcode.com/problems/find-if-path-exists-in-graph/)

<details><summary>1 · Pattern</summary>

BFS/DFS or Union-Find.

</details>

<details><summary>2 · Key idea</summary>

Build an adjacency list and traverse from source.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
adj; BFS from source with visited; return visited[dest]
```

</details>

<a id="1020"></a>
### 1020. Number of Enclaves  🟡 🎁

[LeetCode](https://leetcode.com/problems/number-of-enclaves/)

<details><summary>1 · Pattern</summary>

Like Surrounded Regions: sink border-connected land first.

</details>

<details><summary>2 · Key idea</summary>

Count the land cells that remain.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs from border land -> 0; count remaining 1s
```

</details>

<a id="1091"></a>
### 1091. Shortest Path in Binary Matrix  🟡 ➕

[LeetCode](https://leetcode.com/problems/shortest-path-in-binary-matrix/)

<details><summary>1 · Pattern</summary>

BFS with 8 directions.

</details>

<details><summary>2 · Key idea</summary>

BFS in an unweighted grid gives the shortest path; path length counts cells.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if start or end blocked -1; q=[(0,0,1)]; BFS 8 dirs; return dist when reaching (n-1,n-1)
```

</details>

<a id="547"></a>
### 547. Number of Provinces  🟡 ➕

[LeetCode](https://leetcode.com/problems/number-of-provinces/)

<details><summary>1 · Pattern</summary>

Connected components on an adjacency matrix.

</details>

<details><summary>2 · Key idea</summary>

DFS from each unvisited city or Union-Find.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for i: if !visited[i]: count++; dfs(i) over isConnected[i][j]==1
```

</details>

<a id="785"></a>
### 785. Is Graph Bipartite?  🟡 🎁

[LeetCode](https://leetcode.com/problems/is-graph-bipartite/)

<details><summary>1 · Pattern</summary>

2-colouring with BFS/DFS.

</details>

<details><summary>2 · Key idea</summary>

Neighbours must get the opposite colour; a conflict means not bipartite. Check every component.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
color=-1s; for s: if uncolored: BFS assign 1-color[u] to neighbours; conflict -> false
```

</details>

<a id="1905"></a>
### 1905. Count Sub Islands  🟡 🎁

[LeetCode](https://leetcode.com/problems/count-sub-islands/)

<details><summary>1 · Pattern</summary>

Flood fill grid2 islands and check every cell is land in grid1.

</details>

<details><summary>2 · Key idea</summary>

Don't stop the DFS early: finish flooding even when you find a mismatch.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for island in grid2: ok=true; dfs marks cells and sets ok=false if grid1[r][c]==0; count if ok
```

</details>

<a id="399"></a>
### 399. Evaluate Division  🟡 🎁

[LeetCode](https://leetcode.com/problems/evaluate-division/)

<details><summary>1 · Pattern</summary>

Weighted graph a -> b with weight a/b (and b -> a with b/a).

</details>

<details><summary>2 · Key idea</summary>

A query is the product of weights along any path.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
build graph; for (x,y): DFS from x multiplying weights until y; -1 if unreachable
```

</details>

<a id="752"></a>
### 752. Open the Lock  🟡 ➕

[LeetCode](https://leetcode.com/problems/open-the-lock/)

<details><summary>1 · Pattern</summary>

BFS over the 10^4 lock states.

</details>

<details><summary>2 · Key idea</summary>

Each state has 8 neighbours (each wheel +1/-1). Dead-ends are pre-visited.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if '0000' dead -1; BFS by levels; return level when target popped
```

</details>

<a id="1466"></a>
### 1466. Reorder Routes to Make All Paths Lead to the City Zero  🟡 🎁

[LeetCode](https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/)

<details><summary>1 · Pattern</summary>

Traverse as undirected from 0, count edges pointing away.

</details>

<details><summary>2 · Key idea</summary>

Store each edge in both directions with a flag saying whether it is original.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
adj[a].add((b,1)); adj[b].add((a,0)); DFS from 0; sum the flags of traversed edges
```

</details>

<a id="721"></a>
### 721. Accounts Merge  🟡 🎁

[LeetCode](https://leetcode.com/problems/accounts-merge/)

<details><summary>1 · Pattern</summary>

Union-Find on emails (or on account indices).

</details>

<details><summary>2 · Key idea</summary>

Union every email of an account with the first one; group by root.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for acc: for e: union(e, acc[1]); owner[e]=name; group emails by find(e); sort each group
```

</details>

<a id="802"></a>
### 802. Find Eventual Safe States  🟡 🎁

[LeetCode](https://leetcode.com/problems/find-eventual-safe-states/)

<details><summary>1 · Pattern</summary>

3-color DFS (or reverse-graph topological sort).

</details>

<details><summary>2 · Key idea</summary>

A node is safe if every path from it ends at a terminal node, i.e., it can't reach a cycle.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
state 0=unvisited,1=visiting,2=safe; safe(u): if state 1 false; if 2 true; mark 1; all(safe(v)); mark 2
```

</details>
