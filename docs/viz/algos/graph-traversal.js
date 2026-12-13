V.register({
  id: "graph-traversal",
  title: "BFS vs DFS on an adjacency list",
  topic: "11-graphs",
  intro: `<p>Both traversals use a <b>visited</b> set so each node is processed once: O(V + E).</p>
<ul><li><b>BFS</b> (queue) explores in rings of increasing distance, so it finds <b>shortest paths in unweighted graphs</b>.</li>
<li><b>DFS</b> (stack / recursion) goes as deep as possible first, which suits connectivity, cycle detection, topological order and backtracking.</li></ul>
<p>Edges: <code>a-b</code> undirected, <code>a&gt;b</code> directed.</p>`,
  inputs: [
    { name: "edges", label: "edges", type: "strings", value: "0-1, 0-2, 1-3, 1-4, 2-5, 4-6, 5-6, 3-7", wide: true },
    { name: "start", label: "start", type: "number", value: "0" },
    { name: "mode", label: "mode (bfs | dfs)", type: "string", value: "bfs" },
  ],
  presets: [{ label: "DFS", values: { mode: "dfs" } }],
  code: (inp) => inp.mode.trim() === "dfs" ? [
    "visited = {}",
    "function dfs(u):",
    "  visited.add(u); order.add(u)",
    "  for v in adj[u]:",
    "    if v not in visited: dfs(v)",
    "dfs(start)",
  ] : [
    "visited = {start}; queue = [start]; dist[start] = 0",
    "while queue:",
    "  u = queue.popFront(); order.add(u)",
    "  for v in adj[u]:",
    "    if v not in visited:",
    "      visited.add(v); dist[v] = dist[u] + 1; queue.push(v)",
  ],
  validate: ({ edges, mode }) => {
    if (!["bfs", "dfs"].includes(mode.trim())) return "mode must be bfs or dfs";
    if (edges.some((e) => !/^\d+[->]\d+$/.test(e))) return "edges look like 0-1 or 0>1";
  },
  run({ edges, start, mode }, S) {
    const E = edges.map((e) => { const d = e.includes(">"); const [u, v] = e.split(/[->]/).map(Number); return { u, v, d }; });
    const ids = [...new Set(E.flatMap((e) => [e.u, e.v]).concat([start]))].sort((a, b) => a - b);
    if (ids.length > 14) throw new Error("Use at most 14 nodes");
    const adj = Object.fromEntries(ids.map((i) => [i, []]));
    for (const e of E) { adj[e.u].push(e.v); if (!e.d) adj[e.v].push(e.u); }
    for (const k in adj) adj[k].sort((a, b) => a - b);
    // layout: BFS layers from start, unreachable nodes in an extra layer
    const layer = { [start]: 0 }, q0 = [start];
    while (q0.length) { const u = q0.shift(); for (const v of adj[u]) if (layer[v] == null) { layer[v] = layer[u] + 1; q0.push(v); } }
    const maxL = Math.max(...Object.values(layer));
    ids.forEach((i) => { if (layer[i] == null) layer[i] = maxL + 1; });
    const byL = {};
    ids.forEach((i) => (byL[layer[i]] = byL[layer[i]] || []).push(i));
    const pos = {};
    for (const [L, arr] of Object.entries(byL)) arr.forEach((id, k) => (pos[id] = { x: +L * 1.3, y: k - (arr.length - 1) / 2 }));
    const directed = E.some((e) => e.d);
    const visited = new Set(), order = [], dist = {}, treeEdge = new Set();
    let cur = null, ds = [];
    const snap = (hlEdge) => [{ type: "row", panels: [
      { type: "graph", label: "graph", directed, scale: 80, nodes: ids.map((i) => ({ id: i, x: pos[i].x, y: pos[i].y, cls: i === cur ? "cur" : visited.has(i) ? (order.includes(i) ? "ok" : "win") : "", note: dist[i] != null ? "d=" + dist[i] : null })),
        edges: E.map((e) => ({ u: e.u, v: e.v, curve: pos[e.u].x === pos[e.v].x && Math.abs(pos[e.u].y - pos[e.v].y) > 1 ? 30 : 0, cls: hlEdge && ((hlEdge[0] === e.u && hlEdge[1] === e.v) || (!e.d && hlEdge[0] === e.v && hlEdge[1] === e.u)) ? "cur" : treeEdge.has(e.u + "," + e.v) || (!e.d && treeEdge.has(e.v + "," + e.u)) ? "ok" : "" })) },
      { type: mode.trim() === "dfs" ? "stack" : "queue", label: mode.trim() === "dfs" ? "call stack" : "queue", values: ds.slice() },
    ] }, { type: "array", label: "visit order", values: order }];
    if (mode.trim() === "dfs") {
      S.step(1, "Nothing visited yet.", snap());
      const dfs = (u) => {
        visited.add(u); order.push(u); cur = u; ds.push(`dfs(${u})`);
        S.step(3, `Visit ${u}.`, snap());
        for (const v of adj[u]) {
          if (visited.has(v)) { cur = u; S.step(5, `${v} already visited: skip.`, snap([u, v])); continue; }
          treeEdge.add(u + "," + v); cur = u;
          S.step(5, `${v} not visited: go deeper.`, snap([u, v]));
          dfs(v);
          cur = u;
          S.step(4, `Back at ${u}.`, snap());
        }
        ds.pop();
      };
      dfs(start);
      cur = null;
      S.step(6, `DFS order: <b>${order.join(" → ")}</b>.`, snap());
      return;
    }
    visited.add(start); dist[start] = 0; ds = [start];
    S.step(1, `Start at ${start}: distance 0.`, snap());
    while (ds.length) {
      const u = ds.shift(); order.push(u); cur = u;
      S.step(3, `Dequeue ${u} (distance ${dist[u]}).`, snap());
      for (const v of adj[u]) {
        if (visited.has(v)) { S.step(5, `${v} already discovered: skip.`, snap([u, v])); continue; }
        visited.add(v); dist[v] = dist[u] + 1; ds.push(v); treeEdge.add(u + "," + v);
        S.step(6, `Discover ${v}: distance ${dist[v]}. Enqueue.`, snap([u, v]));
      }
    }
    cur = null;
    S.step(2, `BFS order: <b>${order.join(" → ")}</b>. The green edges form a shortest-path tree; d = number of edges from ${start}.`, snap());
  },
});
