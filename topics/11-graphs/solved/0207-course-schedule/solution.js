/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function (numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indeg = new Array(numCourses).fill(0);
  for (const [a, b] of prerequisites) { adj[b].push(a); indeg[a]++; }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
  for (let h = 0; h < q.length; h++)          // q.length = courses taken at the end
    for (const v of adj[q[h]]) if (--indeg[v] === 0) q.push(v);
  return q.length === numCourses;
};

const test = require("node:test");
const assert = require("node:assert");
test("Course Schedule", () => {
  assert.strictEqual(canFinish(2, [[1, 0]]), true);
  assert.strictEqual(canFinish(2, [[1, 0], [0, 1]]), false);
  assert.strictEqual(canFinish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), true);
  assert.strictEqual(canFinish(3, [[0, 1], [1, 2], [2, 0]]), false);
  assert.strictEqual(canFinish(1, []), true);
});
