/**
 * @param {number[][]} points
 * @return {number}
 */
var minCostConnectPoints = function (points) {
  const n = points.length;
  const dist = new Array(n).fill(Infinity), inTree = new Array(n).fill(false);
  dist[0] = 0;
  let cost = 0;
  for (let iter = 0; iter < n; iter++) {
    let u = -1;
    for (let v = 0; v < n; v++) if (!inTree[v] && (u === -1 || dist[v] < dist[u])) u = v;
    inTree[u] = true;
    cost += dist[u];
    for (let v = 0; v < n; v++) {
      if (inTree[v]) continue;
      const d = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
      if (d < dist[v]) dist[v] = d;
    }
  }
  return cost;
};

const test = require("node:test");
const assert = require("node:assert");
test("Min Cost to Connect All Points", () => {
  assert.strictEqual(minCostConnectPoints([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]), 20);
  assert.strictEqual(minCostConnectPoints([[3, 12], [-2, 5], [-4, 1]]), 18);
  assert.strictEqual(minCostConnectPoints([[0, 0]]), 0);
  assert.strictEqual(minCostConnectPoints([[0, 0], [1, 1], [1, 0], [-1, 1]]), 4);
});
