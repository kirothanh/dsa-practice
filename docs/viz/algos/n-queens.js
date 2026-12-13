V.register({
  id: "n-queens",
  title: "N-Queens with pruning",
  topic: "10-backtracking",
  intro: `<p>Place one queen per row. For each column in the current row check three sets in O(1): <b>columns</b>, <b>"\\" diagonals</b> (same <code>r - c</code>)
and <b>"/" diagonals</b> (same <code>r + c</code>). If safe, place and recurse to the next row; when a row has no safe column, <b>backtrack</b>.
Pruning makes this far faster than trying all placements.</p>`,
  inputs: [{ name: "n", label: "n (4-6)", type: "number", value: "4" }, { name: "all", label: "find all solutions? (yes/no)", type: "string", value: "no" }],
  presets: [{ label: "n = 5", values: { n: "5" } }, { label: "all for n = 4", values: { n: "4", all: "yes" } }],
  code: [
    "function dfs(r):",
    "  if r == n: record board; return",
    "  for c in 0..n-1:",
    "    if c in cols or (r-c) in diag1 or (r+c) in diag2: continue",
    "    place queen at (r, c); add c, r-c, r+c to sets",
    "    dfs(r + 1)",
    "    remove queen; remove c, r-c, r+c   // backtrack",
  ],
  validate: ({ n }) => (n < 1 || n > 6 ? "n must be 1..6" : undefined),
  run({ n, all }, S) {
    const findAll = /^y/i.test(all.trim());
    const board = Array.from({ length: n }, () => Array(n).fill(""));
    const cols = new Set(), d1 = new Set(), d2 = new Set();
    let solutions = 0;
    const snap = (cls) => [{ type: "row", panels: [
      { type: "grid", label: "board", rows: board, cls: cls || {}, raw: true, colLabels: [...Array(n).keys()], rowLabels: [...Array(n).keys()] },
      { type: "vars", values: { cols: `{${[...cols]}}`, "r-c": `{${[...d1]}}`, "r+c": `{${[...d2]}}`, solutions } },
    ] }];
    const attacked = (r, c) => {
      const cls = {};
      for (let k = 0; k < n; k++) for (let j = 0; j < n; j++) if (board[k][j] === "♛" && (j === c || k - j === r - c || k + j === r + c)) cls[k + "," + j] = "bad";
      return cls;
    };
    let stop = false;
    const dfs = (r) => {
      if (r === n) { solutions++; S.step(2, `All ${n} queens placed: solution #${solutions}!`, snap(Object.fromEntries(board.flatMap((row, k) => row.map((v, j) => [k + "," + j, v ? "ok" : ""]))))); if (!findAll) stop = true; return; }
      for (let c = 0; c < n && !stop; c++) {
        if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) {
          S.step(4, `(${r}, ${c}) is attacked (${cols.has(c) ? "same column" : d1.has(r - c) ? "same \\ diagonal" : "same / diagonal"}): skip.`, snap({ ...attacked(r, c), [r + "," + c]: "bad" }));
          continue;
        }
        board[r][c] = "♛"; cols.add(c); d1.add(r - c); d2.add(r + c);
        S.step(5, `Place a queen at (${r}, ${c}).`, snap({ [r + "," + c]: "cur" }));
        dfs(r + 1);
        if (stop) return;
        board[r][c] = ""; cols.delete(c); d1.delete(r - c); d2.delete(r + c);
        S.step(7, `Backtrack: remove the queen from (${r}, ${c}) and try the next column.`, snap({ [r + "," + c]: "path" }));
      }
      if (!stop) S.step(3, `Row ${r} has no safe column left: return to row ${r - 1}.`, snap());
    };
    dfs(0);
    S.step(1, solutions ? `Found ${solutions} solution(s) for n = ${n}.` : `No solution for n = ${n}.`, snap());
  },
});
