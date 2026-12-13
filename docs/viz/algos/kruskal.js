V.register({
  id: "kruskal",
  title: "Minimum spanning tree: Kruskal + Union-Find",
  topic: "12-advanced-graphs",
  intro: `<p>A <b>minimum spanning tree</b> connects all V nodes with V-1 edges of minimum total weight. <b>Kruskal</b>: sort edges by weight and take each edge
unless it connects two nodes that are <b>already connected</b> (that would make a cycle). Union-Find answers "already connected?" in ~O(1).
O(E log E). (Prim's grows one tree from a start node with a heap instead, see Min Cost to Connect All Points.)</p>`,
  inputs: [{ name: "edges", label: "weighted edges a-b:w", type: "strings", value: "0-1:7, 0-3:5, 1-2:8, 1-3:9, 1-4:7, 2-4:5, 3-4:15, 3-5:6, 4-5:8, 4-6:9, 5-6:11", wide: true }],
  code: [
    "sort edges by weight",
    "for (u, v, w) in edges:",
    "  if find(u) == find(v): skip            // would form a cycle",
    "  union(u, v); mst.add(edge); cost += w",
    "  if mst has V-1 edges: stop",
  ],
  validate: ({ edges }) => (edges.some((e) => !/^\d+-\d+:\d+$/.test(e)) ? "edges look like 0-1:7" : undefined),
  run({ edges }, S) {
    const E = edges.map((e) => { const m = e.match(/^(\d+)-(\d+):(\d+)$/); return { u: +m[1], v: +m[2], w: +m[3], s: e }; });
    const ids = [...new Set(E.flatMap((e) => [e.u, e.v]))].sort((a, b) => a - b);
    if (ids.length > 12) throw new Error("Use at most 12 nodes");
    const pos = V.forceLayout(ids, E.map((e) => [e.u, e.v]));
    const parent = Object.fromEntries(ids.map((i) => [i, i]));
    const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const state = E.map(() => "");
    const sorted = E.map((e, k) => k).sort((a, b) => E[a].w - E[b].w);
    let cost = 0, taken = 0, cur = -1;
    const comp = () => { const c = {}; ids.forEach((i) => (c[i] = find(i))); return c; };
    const snap = () => {
      const c = comp();
      return [{ type: "graph", label: "graph (note = component root)", scale: 95, nodes: ids.map((i) => ({ id: i, ...pos[i], note: "r" + c[i], cls: cur >= 0 && (E[cur].u === i || E[cur].v === i) ? "cur" : "" })),
        edges: E.map((e, k) => ({ u: e.u, v: e.v, w: e.w, cls: k === cur ? (state[k] || "cur") : state[k] })) },
      { type: "array", label: "edges sorted by weight", values: sorted.map((k) => `${E[k].u}-${E[k].v}:${E[k].w}`), cls: Object.fromEntries(sorted.map((k, i) => [i, k === cur ? "cur" : state[k] === "ok" ? "ok" : state[k] === "bad" ? "dim" : ""])) },
      { type: "vars", values: { "MST edges": `${taken} / ${ids.length - 1}`, cost } }];
    };
    S.step(1, "Sort the edges by weight; cheapest first.", snap());
    for (const k of sorted) {
      cur = k; const e = E[k];
      S.step(2, `Consider ${e.u}-${e.v} (weight ${e.w}).`, snap());
      if (find(e.u) === find(e.v)) {
        state[k] = "bad";
        S.step(3, `${e.u} and ${e.v} already have the same root: adding this edge would make a cycle. Skip.`, snap());
        continue;
      }
      parent[find(e.u)] = find(e.v);
      state[k] = "ok"; cost += e.w; taken++;
      S.step(4, `Different components: take it. Cost = ${cost}.`, snap());
      if (taken === ids.length - 1) { cur = -1; S.step(5, `${taken} edges = V-1: the spanning tree is complete. Total weight <b>${cost}</b>.`, snap()); return; }
    }
    cur = -1;
    S.step(5, `Ran out of edges with ${taken} taken: the graph is not connected (this is a spanning forest). Cost ${cost}.`, snap());
  },
});
