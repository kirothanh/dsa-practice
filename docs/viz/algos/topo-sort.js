V.register({
  id: "topo-sort",
  title: "Topological sort (Kahn's algorithm)",
  topic: "11-graphs",
  intro: `<p>A topological order lists nodes so that every edge <code>a → b</code> has <code>a</code> before <code>b</code>, e.g. courses before the ones that need them.
<b>Kahn's algorithm</b>: repeatedly take a node with <b>in-degree 0</b> (nothing left that must come before it), output it and "remove" its outgoing edges.
If some nodes never reach in-degree 0, they're stuck in a <b>cycle</b> → no valid order (Course Schedule returns false).</p>`,
  inputs: [
    { name: "n", label: "number of nodes", type: "number", value: "6" },
    { name: "edges", label: "edges a>b (a before b)", type: "strings", value: "0>1, 0>2, 1>3, 2>3, 3>4, 2>5, 5>4", wide: true },
  ],
  presets: [{ label: "With a cycle", values: { n: "4", edges: "0>1, 1>2, 2>3, 3>1" } }],
  code: [
    "indeg[v] = number of edges into v",
    "queue = all v with indeg[v] == 0",
    "while queue:",
    "  u = queue.popFront(); order.add(u)",
    "  for v in adj[u]:",
    "    indeg[v]--",
    "    if indeg[v] == 0: queue.push(v)",
    "return len(order) == n ? order : 'cycle!'",
  ],
  validate: ({ n, edges }) => (n < 1 || n > 12 ? "n must be 1..12" : edges.some((e) => !/^\d+>\d+$/.test(e)) ? "edges look like 0>1" : edges.some((e) => e.split(">").some((x) => +x >= n)) ? "node ids must be < n" : undefined),
  run({ n, edges }, S) {
    const E = edges.map((e) => e.split(">").map(Number));
    const adj = Array.from({ length: n }, () => []), indeg = Array(n).fill(0);
    for (const [u, v] of E) { adj[u].push(v); indeg[v]++; }
    // layout by longest-path layers (cycle nodes put last)
    const lvl = Array(n).fill(0), tmp = indeg.slice(), q0 = [];
    tmp.forEach((d, i) => d === 0 && q0.push(i));
    const seen = new Set();
    while (q0.length) { const u = q0.shift(); seen.add(u); for (const v of adj[u]) { lvl[v] = Math.max(lvl[v], lvl[u] + 1); if (--tmp[v] === 0) q0.push(v); } }
    const maxL = Math.max(0, ...lvl);
    for (let i = 0; i < n; i++) if (!seen.has(i)) lvl[i] = maxL + 1;
    const byL = {};
    for (let i = 0; i < n; i++) (byL[lvl[i]] = byL[lvl[i]] || []).push(i);
    const pos = {};
    for (const [L, arr] of Object.entries(byL)) arr.forEach((id, k) => (pos[id] = { x: +L * 1.4, y: k - (arr.length - 1) / 2 }));
    const order = [], done = new Set(), removed = new Set();
    let queue = [], cur = null;
    const snap = (hl) => [{ type: "row", panels: [
      { type: "graph", label: "graph (note = current in-degree)", directed: true, scale: 80, nodes: [...Array(n).keys()].map((i) => ({ id: i, ...pos[i], cls: i === cur ? "cur" : done.has(i) ? "ok" : queue.includes(i) ? "win" : "", note: "in=" + indeg[i] })),
        edges: E.map(([u, v], k) => ({ u, v, curve: pos[u].x === pos[v].x ? 34 : 0, cls: hl === k ? "cur" : removed.has(k) ? "dim" : "" })) },
      { type: "queue", label: "queue (in-degree 0)", values: queue.slice() },
    ] }, { type: "array", label: "indeg", values: indeg, small: true }, { type: "array", label: "order", values: order }];
    S.step(1, "Count incoming edges for every node.", snap());
    for (let i = 0; i < n; i++) if (indeg[i] === 0) queue.push(i);
    S.step(2, `Nodes with no prerequisites: ${queue.join(", ") || "none"}.`, snap());
    while (queue.length) {
      const u = queue.shift(); order.push(u); done.add(u); cur = u;
      S.step(4, `Take ${u} and append it to the order.`, snap());
      E.forEach(([a, v], k) => {
        if (a !== u) return;
        indeg[v]--; removed.add(k);
        S.step(6, `Remove edge ${u}→${v}: indeg[${v}] = ${indeg[v]}.`, snap(k));
        if (indeg[v] === 0) { queue.push(v); S.step(7, `${v} has no remaining prerequisites: enqueue it.`, snap()); }
      });
      cur = null;
    }
    if (order.length === n) S.step(8, `Order: <b>${order.join(" → ")}</b>. Every edge points forward.`, snap());
    else S.step(8, `Only ${order.length}/${n} nodes were output. The rest (${[...Array(n).keys()].filter((i) => !done.has(i)).join(", ")}) wait on each other: <b>cycle detected</b>.`, snap());
  },
});
