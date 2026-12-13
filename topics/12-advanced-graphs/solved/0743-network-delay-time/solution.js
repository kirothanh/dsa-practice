class MinHeap {
  constructor(cmp = (a, b) => a - b) { this.a = []; this.cmp = cmp; }
  size() { return this.a.length; }
  peek() { return this.a[0]; }
  push(x) {
    const a = this.a; a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(a[i], a[p]) >= 0) break;
      [a[i], a[p]] = [a[p], a[i]]; i = p;
    }
  }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < a.length && this.cmp(a[l], a[m]) < 0) m = l;
        if (r < a.length && this.cmp(a[r], a[m]) < 0) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]]; i = m;
      }
    }
    return top;
  }
}

/**
 * @param {number[][]} times
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var networkDelayTime = function (times, n, k) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) adj[u].push([v, w]);
  const dist = new Map();
  const pq = new MinHeap((a, b) => a[0] - b[0]); // [distance, node]
  pq.push([0, k]);
  while (pq.size()) {
    const [d, u] = pq.pop();
    if (dist.has(u)) continue;
    dist.set(u, d);
    for (const [v, w] of adj[u]) if (!dist.has(v)) pq.push([d + w, v]);
  }
  return dist.size === n ? Math.max(...dist.values()) : -1;
};

const test = require("node:test");
const assert = require("node:assert");
test("Network Delay Time", () => {
  assert.strictEqual(networkDelayTime([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2), 2);
  assert.strictEqual(networkDelayTime([[1, 2, 1]], 2, 1), 1);
  assert.strictEqual(networkDelayTime([[1, 2, 1]], 2, 2), -1);
  assert.strictEqual(networkDelayTime([[1, 2, 4], [1, 3, 1], [3, 2, 1]], 3, 1), 2);
});
