# 146. LRU Cache · 🟡 Medium · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/lru-cache/) · Topic: [Linked List](../../README.md) · ✍️ [practice](../../practice/0146-lru-cache/)

## Problem in one sentence
Design a cache with `get` and `put` in **O(1)** that evicts the **least recently used** key when over capacity.

## Key insight: hash map + doubly linked list
* The **map** finds a key's node in O(1).
* The **doubly linked list** keeps usage order: most recent next to `head`, least recent next to `tail`. With `prev` pointers a node can be unlinked in O(1).
* Two **dummy** nodes (`head`, `tail`) remove all null checks.

```text
head ⇄ [3] ⇄ [1] ⇄ [2] ⇄ tail          capacity 3, most recent first
get(2)   → unlink [2], insert after head:   head ⇄ [2] ⇄ [3] ⇄ [1] ⇄ tail
put(4)   → full: evict tail.prev = [1], map.remove(1); insert [4] at front
           head ⇄ [4] ⇄ [2] ⇄ [3] ⇄ tail
```

## Operations
* `get(k)`: missing → -1. Otherwise move the node to the front, return its value.
* `put(k, v)`: existing → update value, move to front. New → create, add to front and map; if `size > capacity`, remove `tail.prev` from list **and** map.

The node must store its **key** so eviction can delete it from the map.

## Complexity
O(1) per operation, O(capacity) space.

## Language shortcuts (good to know, but learn the manual version for interviews)
* Java: `LinkedHashMap` with `accessOrder = true` and `removeEldestEntry`.
* JS: `Map` keeps insertion order: delete + re-set moves a key to the end; `map.keys().next().value` is the oldest.
* Python: `collections.OrderedDict` with `move_to_end` and `popitem(last=False)`.

## Code
[Java](Solution.java) (manual list) · [JavaScript](solution.js) (manual list) · [Python](solution.py) (manual list + OrderedDict). Run: `./run.sh test 146`
