function ListNode(val) { this.val = val; this.next = null; }

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function (head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
};

const test = require("node:test");
const assert = require("node:assert");
const build = (vals, pos) => {
  const nodes = vals.map((v) => new ListNode(v));
  nodes.forEach((n, i) => (n.next = nodes[i + 1] ?? null));
  if (pos >= 0) nodes[nodes.length - 1].next = nodes[pos];
  return nodes[0] ?? null;
};
test("Linked List Cycle", () => {
  assert.strictEqual(hasCycle(build([3, 2, 0, -4], 1)), true);
  assert.strictEqual(hasCycle(build([1, 2], 0)), true);
  assert.strictEqual(hasCycle(build([1], -1)), false);
  assert.strictEqual(hasCycle(build([], -1)), false);
});
