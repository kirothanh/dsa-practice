V.register({
  id: "union-find",
  title: "Union-Find (Disjoint Set Union)",
  topic: "11-graphs",
  intro: `<p>Union-Find keeps a forest; each tree is one connected component and its <b>root</b> is the component's representative.</p>
<ul><li><code>find(x)</code>: follow parents to the root. <b>Path compression</b> points every visited node straight at the root.</li>
<li><code>union(a, b)</code>: attach the root of the shorter tree under the taller one (<b>union by rank</b>).</li></ul>
<p>With both tricks each operation is almost O(1) (inverse Ackermann). If <code>find(a) == find(b)</code> before a union, the edge closes a <b>cycle</b> (Redundant Connection).</p>`,
  inputs: [
    { name: "n", label: "number of nodes", type: "number", value: "8" },
    { name: "edges", label: "union edges in order", type: "strings", value: "0-1, 2-3, 1-3, 4-5, 6-7, 5-7, 3-7, 0-6", wide: true },
  ],
  code: [
    "parent[i] = i; rank[i] = 0",
    "find(x):",
    "  if parent[x] != x: parent[x] = find(parent[x])   // compress",
    "  return parent[x]",
    "union(a, b):",
    "  ra = find(a); rb = find(b)",
    "  if ra == rb: return false        // already connected: cycle!",
    "  attach lower-rank root under higher-rank root",
    "  if ranks equal: rank[new root]++",
  ],
  validate: ({ n, edges }) => (n < 1 || n > 12 ? "n must be 1..12" : edges.some((e) => !/^\d+-\d+$/.test(e) || e.split("-").some((x) => +x >= n)) ? "edges look like 0-1 with ids < n" : undefined),
  run({ n, edges }, S) {
    const parent = [...Array(n).keys()], rank = Array(n).fill(0);
    let comps = n;
    const hl = {};
    const forest = () => {
      const kids = Array.from({ length: n }, () => []);
      for (let i = 0; i < n; i++) if (parent[i] !== i) kids[parent[i]].push(i);
      const mk = (i) => ({ label: i, cls: hl[i] || "", children: kids[i].map(mk) });
      return [...Array(n).keys()].filter((i) => parent[i] === i).map((r) => ({ type: "tree", root: mk(r), gapX: 44, gapY: 56 }));
    };
    const snap = (extra) => [{ type: "row", panels: forest() }, { type: "array", label: "parent", values: parent, cls: hl }, { type: "array", label: "rank", values: rank, small: true }, { type: "vars", values: { components: comps, ...(extra || {}) } }];
    S.step(1, "Every node is its own component.", snap());
    const find = (x, trail) => {
      trail.push(x);
      if (parent[x] !== x) parent[x] = find(parent[x], trail);
      return parent[x];
    };
    for (const e of edges) {
      const [a, b] = e.split("-").map(Number);
      for (const k in hl) delete hl[k];
      hl[a] = "cur"; hl[b] = "cur";
      S.step(5, `union(${a}, ${b})`, snap({ edge: e }));
      const before = parent.slice();
      const ta = [], tb = [];
      const ra = find(a, ta), rb = find(b, tb);
      for (const x of [...ta, ...tb]) hl[x] = "win";
      hl[ra] = "ok"; hl[rb] = "ok";
      const compressed = parent.some((p, i) => p !== before[i]);
      S.step([3, 6], `find(${a}) = ${ra} (path ${ta.join("→")}), find(${b}) = ${rb} (path ${tb.join("→")}).${compressed ? " Path compression re-pointed nodes directly to their root." : ""}`, snap({ edge: e }));
      if (ra === rb) {
        hl[a] = "bad"; hl[b] = "bad";
        S.step(7, `Same root ${ra}: ${a} and ${b} are already connected. Edge ${e} would create a <b>cycle</b> (redundant).`, snap({ edge: e }));
        continue;
      }
      let root = ra, child = rb;
      if (rank[ra] < rank[rb]) { root = rb; child = ra; }
      parent[child] = root;
      if (rank[ra] === rank[rb]) rank[root]++;
      comps--;
      for (const k in hl) delete hl[k];
      hl[root] = "ok"; hl[child] = "path";
      S.step([8, 9], `Attach root ${child} under root ${root} (rank ${rank[root]}). Components: ${comps}.`, snap({ edge: e }));
    }
    for (const k in hl) delete hl[k];
    S.step(1, `Done: <b>${comps}</b> connected component(s).`, snap());
  },
});
