V.register({
  id: "unique-paths",
  title: "Grid DP: Unique Paths / Minimum Path Sum",
  topic: "14-2d-dp",
  intro: `<p>Moving only right or down, a cell can only be entered from the cell <b>above</b> or the cell to the <b>left</b>. So each cell's answer combines two already-computed neighbours:</p>
<ul><li><code>paths</code>: <code>dp[r][c] = dp[r-1][c] + dp[r][c-1]</code> (cells with 1 are obstacles → 0 ways). Unique Paths I and II.</li>
<li><code>minsum</code>: <code>dp[r][c] = grid[r][c] + min(dp[r-1][c], dp[r][c-1])</code>. Minimum Path Sum.</li></ul>
<p>Fill row by row; only the previous row is ever needed, so one 1-D array is enough.</p>`,
  inputs: [
    { name: "mode", label: "mode (paths | minsum)", type: "string", value: "paths" },
    { name: "grid", label: "grid rows (JSON)", type: "json", value: "[[0,0,0,0],[0,1,0,0],[0,0,0,0]]", wide: true },
  ],
  presets: [{ label: "Min path sum", values: { mode: "minsum", grid: "[[1,3,1],[1,5,1],[4,2,1]]" } }, { label: "3 x 7 no obstacles", values: { mode: "paths", grid: "[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]]" } }],
  code: (inp) => inp.mode.trim() === "minsum" ? [
    "dp[0][0] = grid[0][0]",
    "for r, c in row-major order:",
    "  from above = dp[r-1][c] (if r > 0), from left = dp[r][c-1] (if c > 0)",
    "  dp[r][c] = grid[r][c] + min(from above, from left)",
    "return dp[m-1][n-1]",
  ] : [
    "dp[0][0] = 1 (if not an obstacle)",
    "for r, c in row-major order:",
    "  if grid[r][c] is an obstacle: dp[r][c] = 0; continue",
    "  dp[r][c] = dp[r-1][c] + dp[r][c-1]   // missing → 0",
    "return dp[m-1][n-1]",
  ],
  validate: ({ mode, grid }) => {
    if (!["paths", "minsum"].includes(mode.trim())) return "mode must be paths or minsum";
    if (!Array.isArray(grid) || !grid.length || grid.some((r) => !Array.isArray(r) || r.length !== grid[0].length)) return "grid must be a rectangular JSON matrix";
    if (grid.length * grid[0].length > 48) return "Use at most 48 cells";
  },
  run({ mode, grid }, S) {
    const minsum = mode.trim() === "minsum";
    const R = grid.length, C = grid[0].length;
    const dp = grid.map((row) => row.map(() => ""));
    const base = () => { const c = {}; if (!minsum) grid.forEach((row, r) => row.forEach((v, k) => { if (v === 1) c[r + "," + k] = "dim"; })); return c; };
    const snap = (cls) => [{ type: "row", panels: [
      { type: "grid", label: "grid", rows: grid.map((row) => row.map((v) => (minsum ? v : v === 1 ? "▇" : ""))), cls: base(), raw: true },
      { type: "grid", label: minsum ? "dp = min cost to reach" : "dp = number of paths", rows: dp, cls: { ...base(), ...cls } },
    ] }];
    S.step(1, minsum ? "The start cell costs its own value." : "There is exactly one way to stand on the start cell.", snap());
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const up = r > 0 ? dp[r - 1][c] : null, left = c > 0 ? dp[r][c - 1] : null;
      const dep = {};
      if (r > 0) dep[(r - 1) + "," + c] = "win";
      if (c > 0) dep[r + "," + (c - 1)] = "win";
      if (minsum) {
        dp[r][c] = r === 0 && c === 0 ? grid[0][0] : grid[r][c] + Math.min(up ?? Infinity, left ?? Infinity);
        S.step(r === 0 && c === 0 ? 1 : 4, r === 0 && c === 0 ? `dp[0][0] = ${grid[0][0]}.` : `(${r},${c}): ${grid[r][c]} + min(${up ?? "-"}, ${left ?? "-"}) = <b>${dp[r][c]}</b>.`, snap({ ...dep, [r + "," + c]: "cur" }));
      } else {
        if (grid[r][c] === 1) { dp[r][c] = 0; S.step(3, `(${r},${c}) is an obstacle: 0 paths go through it.`, snap({ [r + "," + c]: "bad" })); continue; }
        dp[r][c] = r === 0 && c === 0 ? 1 : (up || 0) + (left || 0);
        S.step(r === 0 && c === 0 ? 1 : 4, r === 0 && c === 0 ? "dp[0][0] = 1." : `(${r},${c}): from above ${up ?? 0} + from left ${left ?? 0} = <b>${dp[r][c]}</b>.`, snap({ ...dep, [r + "," + c]: "cur" }));
      }
    }
    // trace back an optimal / example path
    const path = {};
    let r = R - 1, c = C - 1;
    path[r + "," + c] = "path";
    while (r > 0 || c > 0) {
      if (minsum) { if (r > 0 && (c === 0 || dp[r - 1][c] <= dp[r][c - 1])) r--; else c--; }
      else { if (r > 0 && dp[r - 1][c] > 0) r--; else c--; }
      path[r + "," + c] = "path";
    }
    S.step(5, minsum ? `Minimum path sum = <b>${dp[R - 1][C - 1]}</b> (one optimal path in orange).` : `<b>${dp[R - 1][C - 1]}</b> unique paths (one of them in orange).`, snap(dp[R - 1][C - 1] ? path : {}));
  },
});
