V.register({
  id: "dijkstra",
  title: "Dijkstra's shortest paths with a min-heap",
  topic: "12-advanced-graphs",
  intro: `<p>BFS finds shortest paths when every edge costs 1. With <b>non-negative weights</b>, Dijkstra always expands the unfinished node with the
<b>smallest tentative distance</b> (taken from a min-heap). That distance is final: any other route would go through a node that is already at least as far.
Then <b>relax</b> its edges: <code>if dist[u] + w &lt; dist[v]</code>, improve <code>dist[v]</code>. O((V + E) log V).</p>
<p>Edges: <code>a-b:w</code> undirected, <code>a&gt;b:w</code> directed.</p>`,
  inputs: [
    { name: "edges", label: "weighted edges", type: "strings", value: "0-1:4, 0-2:1, 2-1:2, 1-3:1, 2-3:5, 3-4:3, 2-5:8, 4-5:1", wide: true },
    { name: "src", label: "source", type: "number", value: "0" },
  ],
  presets: [{ label: "Directed (Network Delay)", values: { edges: "2>1:1, 2>3:1, 3>4:1, 1>4:4, 4>0:2", src: "2" } }],
  code: [
    "dist = {all: inf}; dist[src] = 0; heap = [(0, src)]",
    "while heap:",
    "  (d, u) = heap.popMin()",
    "  if u is done: continue          // stale entry",
    "  mark u done                     // d is final",
    "  for (v, w) in adj[u]:",
    "    if d + w < dist[v]:",
    "      dist[v] = d + w; prev[v] = u; heap.push((dist[v], v))",
  ],
  validate: ({ edges }) => (edges.some((e) => !/^\d+[->]\d+:\d+$/.test(e)) ? "edges look like 0-1:4 (non-negative weights)" : undefined),
  run({ edges, src }, S) {
    const E = edges.map((e) => { const m = e.match(/^(\d+)([->])(\d+):(\d+)$/); return { u: +m[1], v: +m[3], w: +m[4], d: m[2] === ">" }; });
    const ids = [...new Set(E.flatMap((e) => [e.u, e.v]).concat([src]))].sort((a, b) => a - b);
    if (ids.length > 12) throw new Error("Use at most 12 nodes");
    const directed = E.some((e) => e.d);
    const adj = Object.fromEntries(ids.map((i) => [i, []]));
    E.forEach((e, k) => { adj[e.u].push({ v: e.v, w: e.w, k }); if (!e.d) adj[e.v].push({ v: e.u, w: e.w, k }); });
    const pos = V.forceLayout(ids, E.map((e) => [e.u, e.v]));
    const dist = Object.fromEntries(ids.map((i) => [i, Infinity])), prev = {}, done = new Set();
    dist[src] = 0;
    let heap = [[0, src]], cur = null;
    const treeEdges = () => new Set(Object.entries(prev).map(([v, p]) => p.k));
    const snap = (hl, hlCls) => {
      const te = treeEdges();
      return [{ type: "row", panels: [
        { type: "graph", label: "graph (note = dist)", directed, scale: 95, nodes: ids.map((i) => ({ id: i, ...pos[i], cls: i === cur ? "cur" : done.has(i) ? "ok" : dist[i] < Infinity ? "win" : "", note: dist[i] === Infinity ? "∞" : dist[i] })),
          edges: E.map((e, k) => ({ u: e.u, v: e.v, w: e.w, cls: k === hl ? hlCls || "cur" : te.has(k) ? "ok" : "" })) },
        { type: "queue", label: "min-heap (dist, node), sorted", values: heap.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([d, u]) => `(${d},${u})`) },
      ] }, { type: "map", label: "dist / prev", head: ["node", "dist (prev)"], entries: ids.map((i) => [i, (dist[i] === Infinity ? "∞" : dist[i]) + (prev[i] ? ` (from ${prev[i].u})` : "")]), cls: cur != null ? { [cur]: "cur" } : {} }];
    };
    S.step(1, `dist[${src}] = 0, everything else ∞.`, snap());
    while (heap.length) {
      heap.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const [d, u] = heap.shift();
      cur = u;
      S.step(3, `Pop the smallest entry (${d}, ${u}).`, snap());
      if (done.has(u)) { S.step(4, `${u} is already finalized: this entry is stale (an older, longer distance). Skip.`, snap()); continue; }
      done.add(u);
      S.step(5, `dist[${u}] = ${d} is now <b>final</b>.`, snap());
      for (const { v, w, k } of adj[u]) {
        if (done.has(v)) continue;
        if (d + w < dist[v]) {
          const old = dist[v];
          dist[v] = d + w; prev[v] = { u, k }; heap.push([dist[v], v]);
          S.step([7, 8], `Relax ${u}→${v}: ${d} + ${w} = ${d + w} < ${old === Infinity ? "∞" : old}. Update dist[${v}] = ${dist[v]} and push.`, snap(k, "cur"));
        } else {
          S.step(7, `Edge ${u}→${v}: ${d} + ${w} = ${d + w} is not better than ${dist[v]}.`, snap(k, "bad"));
        }
      }
    }
    cur = null;
    S.step(2, `Heap empty. Green edges form the shortest-path tree from ${src}. Distances: ${ids.map((i) => `${i}:${dist[i] === Infinity ? "∞" : dist[i]}`).join(", ")}.`, snap());
  },
});
