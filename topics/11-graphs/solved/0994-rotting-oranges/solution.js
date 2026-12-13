/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function (grid) {
  const m = grid.length, n = grid[0].length;
  let level = [], fresh = 0;
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === 2) level.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let minutes = 0;
  while (level.length && fresh > 0) {
    minutes++;
    const next = [];
    for (const [x, y] of level)
      for (const [dx, dy] of dirs) {
        const r = x + dx, c = y + dy;
        if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] !== 1) continue;
        grid[r][c] = 2;
        fresh--;
        next.push([r, c]);
      }
    level = next;
  }
  return fresh === 0 ? minutes : -1;
};

const test = require("node:test");
const assert = require("node:assert");
test("Rotting Oranges", () => {
  assert.strictEqual(orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), 4);
  assert.strictEqual(orangesRotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), -1);
  assert.strictEqual(orangesRotting([[0, 2]]), 0);
  assert.strictEqual(orangesRotting([[2, 1, 1, 1, 2]]), 2);
});
