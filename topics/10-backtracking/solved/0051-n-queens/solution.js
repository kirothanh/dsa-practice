/**
 * @param {number} n
 * @return {string[][]}
 */
var solveNQueens = function (n) {
  const res = [];
  const board = Array.from({ length: n }, () => new Array(n).fill("."));
  const cols = new Set(), diag = new Set(), anti = new Set();
  const place = (r) => {
    if (r === n) { res.push(board.map((row) => row.join(""))); return; }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || diag.has(r - c) || anti.has(r + c)) continue;
      board[r][c] = "Q"; cols.add(c); diag.add(r - c); anti.add(r + c);
      place(r + 1);
      board[r][c] = "."; cols.delete(c); diag.delete(r - c); anti.delete(r + c);
    }
  };
  place(0);
  return res;
};

const test = require("node:test");
const assert = require("node:assert");
test("N-Queens", () => {
  assert.deepStrictEqual(solveNQueens(4), [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]);
  assert.deepStrictEqual(solveNQueens(1), [["Q"]]);
  assert.strictEqual(solveNQueens(2).length, 0);
  assert.strictEqual(solveNQueens(8).length, 92);
});
