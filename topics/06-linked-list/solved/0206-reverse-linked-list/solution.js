function ListNode(val, next) { this.val = val ?? 0; this.next = next ?? null; }

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function (head) {
  let prev = null, cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
};
// one-liner using destructuring: while (cur) [cur.next, prev, cur] = [prev, cur, cur.next];

const test = require("node:test");
const assert = require("node:assert");
const build = (a) => a.reduceRight((next, v) => new ListNode(v, next), null);
const toArr = (n) => { const r = []; for (; n; n = n.next) r.push(n.val); return r; };
test("Reverse Linked List", () => {
  assert.deepStrictEqual(toArr(reverseList(build([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
  assert.deepStrictEqual(toArr(reverseList(build([1, 2]))), [2, 1]);
  assert.deepStrictEqual(toArr(reverseList(build([]))), []);
});
