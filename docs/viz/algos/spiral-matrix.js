V.register({
  id: "spiral-matrix",
  title: "Spiral Matrix: shrinking boundaries",
  topic: "18-math-geometry",
  intro: `<p>Keep four boundaries <code>top, bottom, left, right</code>. Walk the top row → right column → bottom row → left column, and <b>shrink</b> the boundary you just finished.
Before walking the bottom row / left column, re-check <code>top ≤ bottom</code> / <code>left ≤ right</code>: for non-square matrices the last pass can be a single row or column.</p>`,
  inputs: [{ name: "rows", label: "rows", type: "number", value: "4" }, { name: "cols", label: "cols", type: "number", value: "5" }],
  presets: [{ label: "3 x 1", values: { rows: "3", cols: "1" } }, { label: "1 x 4", values: { rows: "1", cols: "4" } }],
  code: [
    "top = 0, bottom = m-1, left = 0, right = n-1",
    "while top <= bottom and left <= right:",
    "  for c in left..right: out.add(m[top][c]);      top++",
    "  for r in top..bottom: out.add(m[r][right]);    right--",
    "  if top <= bottom: for c in right..left: out.add(m[bottom][c]); bottom--",
    "  if left <= right: for r in bottom..top: out.add(m[r][left]);  left++",
  ],
  validate: ({ rows, cols }) => (rows < 1 || cols < 1 || rows > 7 || cols > 7 ? "rows and cols must be 1..7" : undefined),
  run({ rows, cols }, S) {
    const m = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => r * cols + c + 1));
    const out = [], seen = {};
    let top = 0, bottom = rows - 1, left = 0, right = cols - 1;
    const snap = (cur) => [{ type: "grid", label: "matrix", rows: m, cls: { ...seen, ...(cur ? { [cur]: "cur" } : {}) } }, { type: "vars", values: { top, bottom, left, right } }, { type: "array", label: "output", values: out, small: true }];
    const take = (r, c, line, dir) => { out.push(m[r][c]); seen[r + "," + c] = "ok"; S.step(line, `${dir}: take ${m[r][c]}.`, snap(r + "," + c)); };
    S.step(1, "Boundaries hug the whole matrix.", snap());
    while (top <= bottom && left <= right) {
      for (let c = left; c <= right; c++) take(top, c, 3, "→ top row");
      top++; S.step(3, `Top row done: top = ${top}.`, snap());
      for (let r = top; r <= bottom; r++) take(r, right, 4, "↓ right column");
      right--; S.step(4, `Right column done: right = ${right}.`, snap());
      if (top <= bottom) { for (let c = right; c >= left; c--) take(bottom, c, 5, "← bottom row"); bottom--; S.step(5, `bottom = ${bottom}.`, snap()); }
      else S.step(5, "top > bottom: no bottom row left.", snap());
      if (left <= right) { for (let r = bottom; r >= top; r--) take(r, left, 6, "↑ left column"); left++; S.step(6, `left = ${left}.`, snap()); }
      else S.step(6, "left > right: no left column left.", snap());
    }
    S.step(2, `Boundaries crossed: all ${out.length} elements visited in spiral order.`, snap());
  },
});
