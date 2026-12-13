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

class MedianFinder {
  constructor() {
    this.small = new MinHeap((a, b) => b - a); // max-heap: lower half
    this.large = new MinHeap();                // min-heap: upper half
  }
  addNum(num) {
    this.small.push(num);
    this.large.push(this.small.pop());
    if (this.large.size() > this.small.size()) this.small.push(this.large.pop());
  }
  findMedian() {
    if (this.small.size() > this.large.size()) return this.small.peek();
    return (this.small.peek() + this.large.peek()) / 2;
  }
}

const test = require("node:test");
const assert = require("node:assert");
test("Find Median from Data Stream", () => {
  const m = new MedianFinder();
  m.addNum(1); m.addNum(2);
  assert.strictEqual(m.findMedian(), 1.5);
  m.addNum(3);
  assert.strictEqual(m.findMedian(), 2);
  const w = new MedianFinder();
  const stream = [5, 2, 8, -1, 7, 7], want = [5, 3.5, 5, 3.5, 5, 6];
  stream.forEach((x, i) => { w.addNum(x); assert.strictEqual(w.findMedian(), want[i]); });
});
