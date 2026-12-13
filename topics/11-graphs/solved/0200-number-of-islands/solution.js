/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function (grid) {
  const m = grid.length, n = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let count = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] !== "1") continue;
      count++;
      grid[r][c] = "0";                     // mark when ENQUEUED, not when dequeued
      const q = [[r, c]];
      for (let h = 0; h < q.length; h++) {
        const [x, y] = q[h];
        for (const [dx, dy] of dirs) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < m && ny < n && grid[nx][ny] === "1") {
            grid[nx][ny] = "0";
            q.push([nx, ny]);
          }
        }
      }
    }
  }
  return count;
};

const test = require("node:test");
const assert = require("node:assert");
const g = (...rows) => rows.map((r) => [...r]);
test("Number of Islands", () => {
  assert.strictEqual(numIslands(g("11110", "11010", "11000", "00000")), 1);
  assert.strictEqual(numIslands(g("11000", "11000", "00100", "00011")), 3);
  assert.strictEqual(numIslands(g("0")), 0);
  assert.strictEqual(numIslands(g("101", "010", "101")), 5);
});
