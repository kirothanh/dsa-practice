# 7 · Trees

[Roadmap](../../README.md) · ← [Linked List](../06-linked-list/README.md) · next → [Tries](../08-tries/README.md) · [💡 Hints](HINTS.md)

> **Interactive:** ▶ [Pre / In / Post-order and level-order](https://kirothanh.github.io/dsa-practice/viz.html?id=tree-traversals) · ▶ [Recursion with a call stack](https://kirothanh.github.io/dsa-practice/viz.html?id=tree-recursion) · ▶ [Validate BST](https://kirothanh.github.io/dsa-practice/viz.html?id=validate-bst)

**Big idea:** a tree problem is almost always "**solve it for the left subtree, solve it for the right subtree, combine at the node**".
Learn the four traversals, then learn to decide what each recursive call should **return**.

---

## 1. Vocabulary

```text
              4          ← root (depth 0)
            /   \
          2       6      ← depth 1
         / \     / \
        1   3   5   7    ← leaves (no children)

height of the tree = 2 edges (3 levels)     subtree rooted at 2 = {2, 1, 3}
```
```java
class TreeNode { int val; TreeNode left, right; }
```
LeetCode serializes trees **level by level** with `null` for missing children: `[4,2,6,1,3,5,7]`, `[1,null,2]`.

## 2. The four traversals

| Order | Visit | Result on the tree above | Typical use |
|---|---|---|---|
| Pre-order | **node**, left, right | 4 2 1 3 6 5 7 | copy / serialize a tree, pass info **down** |
| In-order | left, **node**, right | 1 2 3 4 5 6 7 | **BST → sorted order** |
| Post-order | left, right, **node** | 1 3 2 5 7 6 4 | compute from children (height, size), delete |
| Level-order (BFS) | level by level | 4 / 2 6 / 1 3 5 7 | levels, right side view, min depth |

▶ [Step through all four](https://kirothanh.github.io/dsa-practice/viz.html?id=tree-traversals)

```java
void dfs(TreeNode node) {
    if (node == null) return;          // base case: empty subtree
    // pre-order work here
    dfs(node.left);
    // in-order work here
    dfs(node.right);
    // post-order work here
}
```

**BFS by levels:** snapshot the queue size at the start of each level.
```java
Queue<TreeNode> q = new ArrayDeque<>();
q.offer(root);
while (!q.isEmpty()) {
    int size = q.size();                      // nodes on this level
    List<Integer> level = new ArrayList<>();
    for (int i = 0; i < size; i++) {
        TreeNode n = q.poll();
        level.add(n.val);
        if (n.left != null) q.offer(n.left);
        if (n.right != null) q.offer(n.right);
    }
    res.add(level);
}
```
<details><summary>JavaScript / Python</summary>

```js
let q = [root];
while (q.length) {
  const next = [], level = [];
  for (const n of q) { level.push(n.val); if (n.left) next.push(n.left); if (n.right) next.push(n.right); }
  res.push(level); q = next;                     // avoids O(n) shift()
}
```
```python
from collections import deque
q = deque([root])
while q:
    level = []
    for _ in range(len(q)):
        n = q.popleft(); level.append(n.val)
        if n.left: q.append(n.left)
        if n.right: q.append(n.right)
    res.append(level)
```
</details>

## 3. Designing the recursion: what do I return?

Ask: *"If I magically knew the answer for my left and right subtrees, how would I compute mine?"*

```text
maxDepth(node) = 1 + max(maxDepth(left), maxDepth(right));   maxDepth(null) = 0

            1            returns 1 + max(3, 1) = 4
          /   \
         2     3         2 returns 1 + max(2, 1) = 3
        / \
       4   5             4 returns 1 + max(1, 0) = 2
      /
     6                   6 returns 1
```
▶ [Watch the call stack grow and unwind](https://kirothanh.github.io/dsa-practice/viz.html?id=tree-recursion)

**Two-value trick:** sometimes the value you *return* to your parent differs from the value you *record* as the answer.
* Diameter: return `height`, but record `leftHeight + rightHeight` in a global `best`.
* Max Path Sum: return the best downward arm `val + max(L, R)`, record `val + L + R`.
* Balanced: return height, or `-1` to signal "already unbalanced".

**Passing info down (pre-order):** Count Good Nodes passes the max-so-far; Path Sum passes the remaining target; Validate BST passes `(low, high)` bounds.

## 4. Binary Search Trees

```text
        8                every node: left subtree < node < right subtree
      /   \
     4     12            search/insert/delete: O(height), O(log n) if balanced
    / \   /  \
   2   6 10  14          in-order traversal → 2 4 6 8 10 12 14 (sorted!)
```
Validation must use **bounds**, not just parent/child comparisons:
```text
      5
     / \
    4   6        6's left child 3 is < 6 (looks fine locally)
       / \       but 3 < 5 and it's in 5's right subtree → NOT a BST
      3   7
```
▶ [Validate with bounds](https://kirothanh.github.io/dsa-practice/viz.html?id=validate-bst)

* **LCA in a BST**: walk from the root; if both values are smaller go left, both larger go right, otherwise you're at the split point.
* **k-th smallest**: in-order traversal, stop at the k-th visit.
* **Delete**: 0 children → remove; 1 child → splice; 2 children → copy the in-order successor (min of right subtree) and delete it there.

## 5. Building trees
Preorder + Inorder → the first preorder value is the root; its index in inorder splits left/right sizes. Use a `value → index` map for O(n).
Serialization: pre-order with `#` markers for null makes the string unambiguous.

## 6. Complexity
Every traversal visits each node once: **O(n) time**. Space is the recursion depth **O(h)**: O(log n) for balanced trees, O(n) for a skewed "linked-list" tree.
BFS uses O(width) for the queue.

## 7. How to recognize which approach

| Question | Approach |
|---|---|
| depth, height, size, balanced, diameter, max path | post-order DFS returning a value |
| path from root, good nodes, bounds | pre-order DFS passing parameters down |
| per-level answers, right view, minimum depth, zigzag | BFS with level size |
| sorted order, k-th smallest, validate BST | in-order |
| two trees at once (same tree, symmetric, subtree) | recurse on pairs `(a, b)` |

## 8. Pitfalls
* Handle `null` first in every recursive function.
* Validate BST with `int` bounds fails when a node equals `Integer.MIN_VALUE`/`MAX_VALUE`: use `long` or `Integer` objects with `null` = unbounded.
* Global variables in Java recursion: use a field or a one-element array (`int[] best = {0}`), since locals can't be mutated inside lambdas/other calls.
* Deep skewed trees (10⁵ nodes) can overflow the stack in recursion: iterative versions exist for every traversal.

## 9. Toolkit in 3 languages

| Task | Java | JavaScript | Python |
|---|---|---|---|
| queue | `Queue<TreeNode> q = new ArrayDeque<>(); q.offer(x); q.poll()` | array + index pointer, or swap level arrays | `deque`: `append`, `popleft` |
| mutable "global" in recursion | field `int best;` or `int[] best = {0}` | closure variable `let best = 0` | `nonlocal best` inside a nested function |
| ± infinity bounds | `Long.MIN_VALUE` / `Long.MAX_VALUE` | `-Infinity` / `Infinity` | `float('-inf')` / `float('inf')` |
| list of lists | `List<List<Integer>> res = new ArrayList<>();` | `const res = [];` | `res = []` |
| reverse a list | `Collections.reverse(list)` | `arr.reverse()` | `lst.reverse()` |
| value → index map | `Map<Integer,Integer> idx = new HashMap<>();` | `new Map()` | `{v: i for i, v in enumerate(inorder)}` |

## 10. Study order
Inorder traversal (recursive + iterative) → Invert → **Max Depth** → Same Tree / Symmetric → Diameter → Balanced → Subtree →
**Level Order** → Right Side View → Count Good Nodes → **Validate BST** → Kth Smallest → LCA (BST, then general) →
Construct from Pre+In → Max Path Sum → Serialize/Deserialize.

## Problems

<!-- PROBLEMS:START -->
| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |
|---:|---|---|:---:|:---:|---|---|
| 226 | [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) | 🟢 Easy | ⭐ | [💡](HINTS.md#226) | [stub](practice/0226-invert-binary-tree/) |  |
| 104 | [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | 🟢 Easy | ⭐ | [💡](HINTS.md#104) | [stub](practice/0104-maximum-depth-of-binary-tree/) | [✅ Java · JS · Python](solved/0104-maximum-depth-of-binary-tree/) |
| 543 | [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) | 🟢 Easy | ⭐ | [💡](HINTS.md#543) | [stub](practice/0543-diameter-of-binary-tree/) |  |
| 110 | [Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/) | 🟢 Easy | ⭐ | [💡](HINTS.md#110) | [stub](practice/0110-balanced-binary-tree/) |  |
| 100 | [Same Tree](https://leetcode.com/problems/same-tree/) | 🟢 Easy | ⭐ | [💡](HINTS.md#100) | [stub](practice/0100-same-tree/) |  |
| 572 | [Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/) | 🟢 Easy | ⭐ | [💡](HINTS.md#572) | [stub](practice/0572-subtree-of-another-tree/) |  |
| 235 | [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) | 🟡 Medium | ⭐ | [💡](HINTS.md#235) | [stub](practice/0235-lowest-common-ancestor-of-a-binary-search-tree/) |  |
| 102 | [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) | 🟡 Medium | ⭐ | [💡](HINTS.md#102) | [stub](practice/0102-binary-tree-level-order-traversal/) | [✅ Java · JS · Python](solved/0102-binary-tree-level-order-traversal/) |
| 199 | [Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/) | 🟡 Medium | ⭐ | [💡](HINTS.md#199) | [stub](practice/0199-binary-tree-right-side-view/) |  |
| 1448 | [Count Good Nodes in Binary Tree](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) | 🟡 Medium | ⭐ | [💡](HINTS.md#1448) | [stub](practice/1448-count-good-nodes-in-binary-tree/) |  |
| 98 | [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) | 🟡 Medium | ⭐ | [💡](HINTS.md#98) | [stub](practice/0098-validate-binary-search-tree/) | [✅ Java · JS · Python](solved/0098-validate-binary-search-tree/) |
| 230 | [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) | 🟡 Medium | ⭐ | [💡](HINTS.md#230) | [stub](practice/0230-kth-smallest-element-in-a-bst/) |  |
| 105 | [Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) | 🟡 Medium | ⭐ | [💡](HINTS.md#105) | [stub](practice/0105-construct-binary-tree-from-preorder-and-inorder-traversal/) |  |
| 124 | [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) | 🔴 Hard | ⭐ | [💡](HINTS.md#124) | [stub](practice/0124-binary-tree-maximum-path-sum/) |  |
| 297 | [Serialize and Deserialize Binary Tree](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) | 🔴 Hard | ⭐ | [💡](HINTS.md#297) | [stub](practice/0297-serialize-and-deserialize-binary-tree/) |  |
| 94 | [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) | 🟢 Easy | ➕ | [💡](HINTS.md#94) | [stub](practice/0094-binary-tree-inorder-traversal/) |  |
| 144 | [Binary Tree Preorder Traversal](https://leetcode.com/problems/binary-tree-preorder-traversal/) | 🟢 Easy | 🎁 | [💡](HINTS.md#144) | [stub](practice/0144-binary-tree-preorder-traversal/) |  |
| 145 | [Binary Tree Postorder Traversal](https://leetcode.com/problems/binary-tree-postorder-traversal/) | 🟢 Easy | 🎁 | [💡](HINTS.md#145) | [stub](practice/0145-binary-tree-postorder-traversal/) |  |
| 101 | [Symmetric Tree](https://leetcode.com/problems/symmetric-tree/) | 🟢 Easy | ➕ | [💡](HINTS.md#101) | [stub](practice/0101-symmetric-tree/) |  |
| 112 | [Path Sum](https://leetcode.com/problems/path-sum/) | 🟢 Easy | ➕ | [💡](HINTS.md#112) | [stub](practice/0112-path-sum/) |  |
| 700 | [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) | 🟢 Easy | 🎁 | [💡](HINTS.md#700) | [stub](practice/0700-search-in-a-binary-search-tree/) |  |
| 108 | [Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) | 🟢 Easy | ➕ | [💡](HINTS.md#108) | [stub](practice/0108-convert-sorted-array-to-binary-search-tree/) |  |
| 701 | [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) | 🟡 Medium | 🎁 | [💡](HINTS.md#701) | [stub](practice/0701-insert-into-a-binary-search-tree/) |  |
| 450 | [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/) | 🟡 Medium | ➕ | [💡](HINTS.md#450) | [stub](practice/0450-delete-node-in-a-bst/) |  |
| 113 | [Path Sum II](https://leetcode.com/problems/path-sum-ii/) | 🟡 Medium | 🎁 | [💡](HINTS.md#113) | [stub](practice/0113-path-sum-ii/) |  |
| 103 | [Binary Tree Zigzag Level Order Traversal](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) | 🟡 Medium | 🎁 | [💡](HINTS.md#103) | [stub](practice/0103-binary-tree-zigzag-level-order-traversal/) |  |
| 236 | [Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) | 🟡 Medium | ➕ | [💡](HINTS.md#236) | [stub](practice/0236-lowest-common-ancestor-of-a-binary-tree/) |  |
| 662 | [Maximum Width of Binary Tree](https://leetcode.com/problems/maximum-width-of-binary-tree/) | 🟡 Medium | 🎁 | [💡](HINTS.md#662) | [stub](practice/0662-maximum-width-of-binary-tree/) |  |
| 114 | [Flatten Binary Tree to Linked List](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) | 🟡 Medium | 🎁 | [💡](HINTS.md#114) | [stub](practice/0114-flatten-binary-tree-to-linked-list/) |  |
| 173 | [Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/) | 🟡 Medium | 🎁 | [💡](HINTS.md#173) | [stub](practice/0173-binary-search-tree-iterator/) |  |
| 968 | [Binary Tree Cameras](https://leetcode.com/problems/binary-tree-cameras/) | 🔴 Hard | 🎁 | [💡](HINTS.md#968) | [stub](practice/0968-binary-tree-cameras/) |  |

**31 problems**: ⭐ NeetCode 150 (15) · ➕ core extra (6) · 🎁 bonus (10). ⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.

<!-- PROBLEMS:END -->
