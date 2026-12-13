# 6 · Linked List

[Roadmap](../../README.md) · ← [Binary Search](../05-binary-search/README.md) · next → [Trees](../07-trees/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Reverse a linked list](https://kirothanh.github.io/dsa-practice/viz.html?id=reverse-list) · ▶ [Fast & slow pointers](https://kirothanh.github.io/dsa-practice/viz.html?id=fast-slow)

**Big idea:** linked-list problems are **pointer surgery**: save what you're about to lose, rewire, advance. Three tools solve almost everything:
a **dummy head**, **prev/curr/next** rewiring, and **fast/slow** pointers.

---

## 1. The structure

```text
head
 │
 ▼
┌───┬───┐   ┌───┬───┐   ┌───┬───┐
│ 1 │ ●─┼──▶│ 2 │ ●─┼──▶│ 3 │ ∅ │
└───┴───┘   └───┴───┘   └───┴───┘
 val next
```
```java
class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }
```

| | Array | Linked list |
|---|---|---|
| access k-th | O(1) | O(k) |
| insert/delete **given the previous node** | O(n) (shift) | **O(1)** |
| memory | contiguous | scattered + pointer per node |

The O(1) insert/delete is why linked lists appear inside other structures: LRU cache (hash map + doubly linked list), LFU, adjacency lists.

## 2. Tool 1 · Dummy (sentinel) head
Whenever the head might change (deleting it, merging, inserting before it), create a fake node in front. Then *every* real node has a predecessor,
and there's no special case. Return `dummy.next`.

```text
dummy → 1 → 2 → 3        remove all 1s: cur = dummy; if cur.next.val == 1: cur.next = cur.next.next
```

## 3. Tool 2 · Reversal (prev / curr / next)

```text
step       prev   curr   list
start      ∅      1      1 → 2 → 3 → ∅
nxt = curr.next         (save 2, or we'd lose the rest of the list)
curr.next = prev        ∅ ← 1    2 → 3 → ∅
prev = curr; curr = nxt
...
end        3      ∅      ∅ ← 1 ← 2 ← 3      return prev
```
▶ [watch the arrows flip](https://kirothanh.github.io/dsa-practice/viz.html?id=reverse-list)

```java
ListNode prev = null, curr = head;
while (curr != null) {
    ListNode nxt = curr.next;   // 1. save
    curr.next = prev;           // 2. flip
    prev = curr;                // 3. advance
    curr = nxt;
}
return prev;
```
<details><summary>JavaScript / Python</summary>

```js
let prev = null, curr = head;
while (curr) { const nxt = curr.next; curr.next = prev; prev = curr; curr = nxt; }
return prev;
```
```python
prev, curr = None, head
while curr:
    curr.next, prev, curr = prev, curr, curr.next   # careful: right side is evaluated first
return prev
```
</details>

Reversal is a building block for Reorder List, Palindrome Linked List, Reverse Nodes in k-Group and Reverse Linked List II.

## 4. Tool 3 · Fast & slow pointers (Floyd)

```text
slow moves 1, fast moves 2
middle:   1 → 2 → 3 → 4 → 5 → ∅     when fast can't move, slow is at 3
cycle:    1 → 2 → 3 → 4 → 5
                  ▲           │
                  └───────────┘     inside the loop the gap shrinks by 1 per step → they meet
```
▶ [visualize middle + cycle](https://kirothanh.github.io/dsa-practice/viz.html?id=fast-slow)

* **Middle**: `while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }`
* **Cycle**: if `slow == fast` at any point → cycle.
* **Cycle entrance**: after they meet, restart one pointer at `head`; move both one step; they meet at the entrance.
  (Why: if the head→entrance distance is `a`, they meet `b` steps into the cycle of length `c`; then `a ≡ c − b (mod c)`.)
* **n-th from the end**: move `fast` n steps first, then move both until `fast` hits the end.

## 5. Merging and k-way merging
Merge two sorted lists with a dummy + tail pointer. For **k** lists, use a min-heap of the current heads: O(N log k).

## 6. Design: LRU cache
```text
HashMap key → node           doubly linked list (most recent at front)
                              head ⇄ [k3] ⇄ [k1] ⇄ [k2] ⇄ tail
get(k1): move node to front.  put(new): insert at front; if over capacity remove tail.prev and its key.
```
Both operations O(1). Use two sentinel nodes (`head`, `tail`) so insert/remove never deal with null neighbours.

## 7. How to recognize it
* Input is a `ListNode` → think dummy, reversal, fast/slow.
* "In place", "O(1) memory" → rewire pointers instead of copying values to an array.
* "Cycle", "duplicate in an array whose values are indices" → Floyd.
* "Most recently used", "O(1) get and put" → hash map + doubly linked list.

## 8. Pitfalls
* Losing the rest of the list: always save `next` before overwriting it.
* Null checks: `fast.next.next` needs `fast != null && fast.next != null`.
* Forgetting to cut a list (`slow.next = null`) after splitting → accidental cycles and infinite loops.
* Drawing helps more here than anywhere else: sketch 3 nodes and trace your pointer updates.

## 9. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| node class | `class ListNode { int val; ListNode next; }` | `function ListNode(val, next) { this.val = val; this.next = next ?? null; }` | `class ListNode: def __init__(self, val=0, next=None)` |
| dummy | `ListNode dummy = new ListNode(0, head);` | `const dummy = new ListNode(0, head);` | `dummy = ListNode(0, head)` |
| null | `null` | `null` (check with `!node`) | `None` |
| identity compare | `a == b` (reference) | `a === b` | `a is b` |
| min-heap of nodes | `new PriorityQueue<ListNode>((a, b) -> a.val - b.val)` | write a small MinHeap (see [CHEATSHEET](../../CHEATSHEET.md)) | `heapq.heappush(h, (node.val, i, node))` (i breaks ties) |
| ordered dict (LRU shortcut) | `LinkedHashMap(cap, 0.75f, true)` + `removeEldestEntry` | `Map` keeps insertion order: delete + re-set to move to end | `collections.OrderedDict` + `move_to_end` |

## 10. Study order
**Reverse Linked List** → Merge Two Sorted Lists → Middle of the List / **Linked List Cycle** → Remove Nth From End → Reorder List →
Add Two Numbers → Copy List with Random Pointer → **LRU Cache** → Find the Duplicate Number → Merge k Sorted Lists → Reverse Nodes in k-Group.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 206 | [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) | 🟢 Easy | ⭐ | [💡](HINTS.md#206) | [stub](practice/0206-reverse-linked-list/) | [✅ Java · JS · Python](solved/0206-reverse-linked-list/) |
| 21 | [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | 🟢 Easy | ⭐ | [💡](HINTS.md#21) | [stub](practice/0021-merge-two-sorted-lists/) |  |
| 143 | [Reorder List](https://leetcode.com/problems/reorder-list/) | 🟡 Medium | ⭐ | [💡](HINTS.md#143) | [stub](practice/0143-reorder-list/) |  |
| 19 | [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) | 🟡 Medium | ⭐ | [💡](HINTS.md#19) | [stub](practice/0019-remove-nth-node-from-end-of-list/) |  |
| 138 | [Copy List with Random Pointer](https://leetcode.com/problems/copy-list-with-random-pointer/) | 🟡 Medium | ⭐ | [💡](HINTS.md#138) | [stub](practice/0138-copy-list-with-random-pointer/) |  |
| 2 | [Add Two Numbers](https://leetcode.com/problems/add-two-numbers/) | 🟡 Medium | ⭐ | [💡](HINTS.md#2) | [stub](practice/0002-add-two-numbers/) |  |
| 141 | [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) | 🟢 Easy | ⭐ | [💡](HINTS.md#141) | [stub](practice/0141-linked-list-cycle/) | [✅ Java · JS · Python](solved/0141-linked-list-cycle/) |
| 287 | [Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/) | 🟡 Medium | ⭐ | [💡](HINTS.md#287) | [stub](practice/0287-find-the-duplicate-number/) |  |
| 146 | [LRU Cache](https://leetcode.com/problems/lru-cache/) | 🟡 Medium | ⭐ | [💡](HINTS.md#146) | [stub](practice/0146-lru-cache/) | [✅ Java · JS · Python](solved/0146-lru-cache/) |
| 23 | [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) | 🔴 Hard | ⭐ | [💡](HINTS.md#23) | [stub](practice/0023-merge-k-sorted-lists/) |  |
| 25 | [Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/) | 🔴 Hard | ⭐ | [💡](HINTS.md#25) | [stub](practice/0025-reverse-nodes-in-k-group/) |  |
| 876 | [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) | 🟢 Easy | ➕ | [💡](HINTS.md#876) | [stub](practice/0876-middle-of-the-linked-list/) |  |
| 234 | [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) | 🟢 Easy | ➕ | [💡](HINTS.md#234) | [stub](practice/0234-palindrome-linked-list/) |  |
| 203 | [Remove Linked List Elements](https://leetcode.com/problems/remove-linked-list-elements/) | 🟢 Easy | 🎁 | [💡](HINTS.md#203) | [stub](practice/0203-remove-linked-list-elements/) |  |
| 83 | [Remove Duplicates from Sorted List](https://leetcode.com/problems/remove-duplicates-from-sorted-list/) | 🟢 Easy | 🎁 | [💡](HINTS.md#83) | [stub](practice/0083-remove-duplicates-from-sorted-list/) |  |
| 160 | [Intersection of Two Linked Lists](https://leetcode.com/problems/intersection-of-two-linked-lists/) | 🟢 Easy | ➕ | [💡](HINTS.md#160) | [stub](practice/0160-intersection-of-two-linked-lists/) |  |
| 142 | [Linked List Cycle II](https://leetcode.com/problems/linked-list-cycle-ii/) | 🟡 Medium | ➕ | [💡](HINTS.md#142) | [stub](practice/0142-linked-list-cycle-ii/) |  |
| 92 | [Reverse Linked List II](https://leetcode.com/problems/reverse-linked-list-ii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#92) | [stub](practice/0092-reverse-linked-list-ii/) |  |
| 24 | [Swap Nodes in Pairs](https://leetcode.com/problems/swap-nodes-in-pairs/) | 🟡 Medium | 🎁 | [💡](HINTS.md#24) | [stub](practice/0024-swap-nodes-in-pairs/) |  |
| 61 | [Rotate List](https://leetcode.com/problems/rotate-list/) | 🟡 Medium | 🎁 | [💡](HINTS.md#61) | [stub](practice/0061-rotate-list/) |  |
| 707 | [Design Linked List](https://leetcode.com/problems/design-linked-list/) | 🟡 Medium | 🎁 | [💡](HINTS.md#707) | [stub](practice/0707-design-linked-list/) |  |
| 86 | [Partition List](https://leetcode.com/problems/partition-list/) | 🟡 Medium | 🎁 | [💡](HINTS.md#86) | [stub](practice/0086-partition-list/) |  |
| 148 | [Sort List](https://leetcode.com/problems/sort-list/) | 🟡 Medium | 🎁 | [💡](HINTS.md#148) | [stub](practice/0148-sort-list/) |  |
| 460 | [LFU Cache](https://leetcode.com/problems/lfu-cache/) | 🔴 Hard | 🎁 | [💡](HINTS.md#460) | [stub](practice/0460-lfu-cache/) |  |

**24 problems**: ⭐ NeetCode 150 (11) · ➕ core extra (4) · 🎁 bonus (9). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
