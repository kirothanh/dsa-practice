V.register({
  id: "rotate-matrix",
  title: "Rotate Image: transpose + reverse rows",
  topic: "18-math-geometry",
  intro: `<p>Rotating 90° clockwise sends <code>(r, c) → (c, n-1-r)</code>. Do it in place in two simple passes:</p>
<ol><li><b>Transpose</b> (swap across the main diagonal): <code>(r, c) → (c, r)</code></li><li><b>Reverse each row</b>: <code>(c, r) → (c, n-1-r)</code></li></ol>
<p>(Counter-clockwise: transpose, then reverse each column.)</p>`,
  inputs: [{ name: "n", label: "n (2-6)", type: "number", value: "4" }],
  code: [
    "for r in 0..n-1:",
    "  for c in r+1..n-1:",
    "    swap(m[r][c], m[c][r])        // transpose",
    "for each row:",
    "  reverse(row)                    // mirror left-right",
  ],
  validate: ({ n }) => (n < 2 || n > 6 ? "n must be 2..6" : undefined),
  run({ n }, S) {
    const m = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => r * n + c + 1));
    const snap = (cls) => [{ type: "grid", label: "matrix", rows: m, cls, rowLabels: [...Array(n).keys()], colLabels: [...Array(n).keys()] }];
    const diag = () => Object.fromEntries([...Array(n).keys()].map((i) => [i + "," + i, "dim"]));
    S.step(1, "Original matrix. The grey cells form the main diagonal (they stay put during the transpose).", snap(diag()));
    for (let r = 0; r < n; r++) for (let c = r + 1; c < n; c++) {
      [m[r][c], m[c][r]] = [m[c][r], m[r][c]];
      S.step(3, `Swap (${r},${c}) ↔ (${c},${r}).`, snap({ ...diag(), [r + "," + c]: "cur", [c + "," + r]: "cur" }));
    }
    S.step(4, "Transposed: rows became columns.", snap(diag()));
    for (let r = 0; r < n; r++) {
      m[r].reverse();
      S.step(5, `Reverse row ${r}.`, snap(Object.fromEntries([...Array(n).keys()].map((c) => [r + "," + c, "ok"]))));
    }
    S.step(5, "Rotated 90° clockwise: the first column (read bottom-up) is now the first row.", snap({}));
  },
});
