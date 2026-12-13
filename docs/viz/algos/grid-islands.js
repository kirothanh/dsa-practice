V.register({
  id: "grid-islands",
  title: "Grid DFS / BFS: Number of Islands",
  topic: "11-graphs",
  intro: `<p>A grid is an <b>implicit graph</b>: each cell is a node, edges go to the 4 neighbours. Scan every cell; when you find unvisited land,
that's a <b>new island</b>: flood-fill it (DFS with a stack/recursion or BFS with a queue) and mark every reached cell so it's never counted again.
Each cell is processed once: O(rows × cols).</p>`,
  inputs: [
    { name: "grid", label: "rows of 1/0 separated by commas", type: "string", value: "11000, 11010, 00100, 00011", wide: true },
    { name: "mode", label: "mode (dfs | bfs)", type: "string", value: "dfs" },
  ],
  presets: [{ label: "BFS", values: { mode: "bfs" } }, { label: "One big island", values: { grid: "11110, 11010, 11000, 00000" } }],
  code: (inp) => inp.mode.trim() === "bfs" ? [
    "count = 0",
    "for each cell (r, c):",
    "  if grid[r][c] == '1':",
    "    count++; grid[r][c] = '0'; queue = [(r, c)]",
    "    while queue: (x, y) = queue.popFront()",
    "      for each neighbour (nx, ny) that is '1':",
    "        grid[nx][ny] = '0'; queue.push((nx, ny))",
    "return count",
  ] : [
    "count = 0",
    "for each cell (r, c):",
    "  if grid[r][c] == '1':",
    "    count++; dfs(r, c)",
    "dfs(r, c):",
    "  if out of bounds or grid[r][c] != '1': return",
    "  grid[r][c] = '0'          // mark visited",
    "  dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)",
    "return count",
  ],
  validate: ({ grid, mode }) => {
    const rows = grid.split(/[\s,]+/).filter(Boolean);
    if (!rows.length || rows.some((r) => r.length !== rows[0].length || /[^01]/.test(r))) return "Rows must be equal-length strings of 0/1";
    if (rows.length * rows[0].length > 64) return "Use at most 64 cells";
    if (!["dfs", "bfs"].includes(mode.trim())) return "mode must be dfs or bfs";
  },
  run({ grid, mode }, S) {
    const g = grid.split(/[\s,]+/).filter(Boolean).map((r) => [...r]);
    const R = g.length, C = g[0].length, bfs = mode.trim() === "bfs";
    const island = {};
    let count = 0, cur = null;
    const palette = ["ok", "vis", "path", "win"];
    const cls = () => {
      const c = {};
      for (let r = 0; r < R; r++) for (let k = 0; k < C; k++) {
        const key = r + "," + k;
        c[key] = island[key] != null ? palette[(island[key] - 1) % palette.length] : g[r][k] === "1" ? "land" : "water";
      }
      if (cur) c[cur] = "cur";
      return c;
    };
    const view = () => g.map((row, r) => row.map((v, k) => (island[r + "," + k] != null ? island[r + "," + k] : v === "1" ? "1" : "")));
    const snap = (ds, label) => [{ type: "row", panels: [
      { type: "grid", label: "grid (number = island id)", rows: view(), cls: cls(), raw: true, colLabels: [...Array(C).keys()], rowLabels: [...Array(R).keys()] },
      { type: bfs ? "queue" : "stack", label: label || (bfs ? "queue" : "call stack"), values: ds || [] },
      { type: "vars", values: { islands: count } },
    ] }];
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    S.step(1, "Scan the grid row by row.", snap());
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      if (g[r][c] !== "1" || island[r + "," + c] != null) continue;
      count++; cur = r + "," + c;
      S.step([3, 4], `Unvisited land at (${r}, ${c}): island #${count}. Flood it.`, snap());
      if (bfs) {
        const q = [[r, c]]; island[r + "," + c] = count;
        S.step(4, `Mark (${r}, ${c}) and enqueue it.`, snap(q.map((p) => `(${p})`)));
        while (q.length) {
          const [x, y] = q.shift(); cur = x + "," + y;
          S.step(5, `Pop (${x}, ${y}).`, snap(q.map((p) => `(${p})`)));
          for (const [dx, dy] of nb) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= R || ny >= C || g[nx][ny] !== "1" || island[nx + "," + ny] != null) continue;
            island[nx + "," + ny] = count; q.push([nx, ny]);
            S.step([6, 7], `Neighbour (${nx}, ${ny}) is land: mark it now (so it is never enqueued twice) and enqueue.`, snap(q.map((p) => `(${p})`)));
          }
        }
      } else {
        const st = [];
        const dfs = (x, y) => {
          if (x < 0 || y < 0 || x >= R || y >= C || g[x][y] !== "1" || island[x + "," + y] != null) return;
          island[x + "," + y] = count; cur = x + "," + y; st.push(`dfs(${x},${y})`);
          S.step(7, `Visit (${x}, ${y}) and mark it.`, snap(st));
          for (const [dx, dy] of nb) dfs(x + dx, y + dy);
          st.pop();
          cur = st.length ? cur : null;
        };
        dfs(r, c);
        S.step(8, `Island #${count} fully explored.`, snap());
      }
      cur = null;
    }
    S.step(bfs ? 8 : 9, `Scan finished: <b>${count}</b> island(s).`, snap());
  },
});
