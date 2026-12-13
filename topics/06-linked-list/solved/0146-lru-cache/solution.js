class Node {
  constructor(key, val) { this.key = key; this.val = val; this.prev = this.next = null; }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
    this.head = new Node(0, 0);
    this.tail = new Node(0, 0);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
  #remove(n) { n.prev.next = n.next; n.next.prev = n.prev; }
  #addFront(n) { n.next = this.head.next; n.prev = this.head; this.head.next.prev = n; this.head.next = n; }

  get(key) {
    const n = this.map.get(key);
    if (!n) return -1;
    this.#remove(n);
    this.#addFront(n);
    return n.val;
  }

  put(key, value) {
    let n = this.map.get(key);
    if (n) { n.val = value; this.#remove(n); this.#addFront(n); return; }
    n = new Node(key, value);
    this.map.set(key, n);
    this.#addFront(n);
    if (this.map.size > this.capacity) {
      const lru = this.tail.prev;
      this.#remove(lru);
      this.map.delete(lru.key);
    }
  }
}

// Short version using Map insertion order (fine on LeetCode too):
class LRUCacheMap {
  constructor(capacity) { this.capacity = capacity; this.m = new Map(); }
  get(key) {
    if (!this.m.has(key)) return -1;
    const v = this.m.get(key); this.m.delete(key); this.m.set(key, v); return v;
  }
  put(key, value) {
    this.m.delete(key); this.m.set(key, value);
    if (this.m.size > this.capacity) this.m.delete(this.m.keys().next().value);
  }
}

const test = require("node:test");
const assert = require("node:assert");
for (const Impl of [LRUCache, LRUCacheMap]) {
  test(`LRU Cache (${Impl.name})`, () => {
    const c = new Impl(2);
    c.put(1, 1); c.put(2, 2);
    assert.strictEqual(c.get(1), 1);
    c.put(3, 3);
    assert.strictEqual(c.get(2), -1);
    c.put(4, 4);
    assert.strictEqual(c.get(1), -1);
    assert.strictEqual(c.get(3), 3);
    assert.strictEqual(c.get(4), 4);
    const d = new Impl(2);
    d.put(2, 1); d.put(2, 2);
    assert.strictEqual(d.get(2), 2);
    d.put(1, 1); d.put(4, 1);
    assert.strictEqual(d.get(2), -1);
  });
}
