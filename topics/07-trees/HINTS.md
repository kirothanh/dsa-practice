# Hints: Trees

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="226"></a>
### 226. Invert Binary Tree  🟢 ⭐

[LeetCode](https://leetcode.com/problems/invert-binary-tree/)

<details><summary>1 · Pattern</summary>

DFS: swap children at every node.

</details>

<details><summary>2 · Key idea</summary>

Inverting a tree = swap left/right, then invert each subtree.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
invert(n): if !n return null; swap(n.left,n.right); invert(n.left); invert(n.right); return n
```

</details>

<a id="104"></a>
### 104. Maximum Depth of Binary Tree  🟢 ⭐

[LeetCode](https://leetcode.com/problems/maximum-depth-of-binary-tree/) · [reference solution](solved/0104-maximum-depth-of-binary-tree/)

<details><summary>1 · Pattern</summary>

Post-order DFS (or BFS level count).

</details>

<details><summary>2 · Key idea</summary>

depth(node) = 1 + max(depth(left), depth(right)); empty tree has depth 0.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
depth(n): if !n return 0; return 1+max(depth(n.left), depth(n.right))
```

</details>

<a id="543"></a>
### 543. Diameter of Binary Tree  🟢 ⭐

[LeetCode](https://leetcode.com/problems/diameter-of-binary-tree/)

<details><summary>1 · Pattern</summary>

DFS returning height, updating a global best.

</details>

<details><summary>2 · Key idea</summary>

The longest path through a node = height(left) + height(right) edges.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
h(n): if !n return 0; L=h(n.left); R=h(n.right); best=max(best,L+R); return 1+max(L,R)
```

</details>

<a id="110"></a>
### 110. Balanced Binary Tree  🟢 ⭐

[LeetCode](https://leetcode.com/problems/balanced-binary-tree/)

<details><summary>1 · Pattern</summary>

DFS returning height, with -1 as an 'unbalanced' signal.

</details>

<details><summary>2 · Key idea</summary>

Checking each node separately is O(n^2); return height and balance together for O(n).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
h(n): if !n 0; L=h(left); R=h(right); if L<0 or R<0 or |L-R|>1 return -1; return 1+max(L,R)
```

</details>

<a id="100"></a>
### 100. Same Tree  🟢 ⭐

[LeetCode](https://leetcode.com/problems/same-tree/)

<details><summary>1 · Pattern</summary>

Parallel DFS on both trees.

</details>

<details><summary>2 · Key idea</summary>

Both null -> same; one null or values differ -> different; otherwise compare children.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
same(p,q): if !p and !q true; if !p or !q or p.val!=q.val false; return same(p.l,q.l) and same(p.r,q.r)
```

</details>

<a id="572"></a>
### 572. Subtree of Another Tree  🟢 ⭐

[LeetCode](https://leetcode.com/problems/subtree-of-another-tree/)

<details><summary>1 · Pattern</summary>

For every node, run Same Tree.

</details>

<details><summary>2 · Key idea</summary>

O(m*n) is accepted; serialization + string search makes it linear.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
isSub(r,s): if !s true; if !r false; if same(r,s) true; return isSub(r.left,s) or isSub(r.right,s)
```

</details>

<a id="235"></a>
### 235. Lowest Common Ancestor of a Binary Search Tree  🟡 ⭐

[LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)

<details><summary>1 · Pattern</summary>

Use BST ordering: walk from the root.

</details>

<details><summary>2 · Key idea</summary>

If both p and q are smaller go left, both larger go right; otherwise the current node is the split point = LCA.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
n=root; while n: if p,q < n go left elif p,q > n go right else return n
```

</details>

<a id="102"></a>
### 102. Binary Tree Level Order Traversal  🟡 ⭐

[LeetCode](https://leetcode.com/problems/binary-tree-level-order-traversal/) · [reference solution](solved/0102-binary-tree-level-order-traversal/)

<details><summary>1 · Pattern</summary>

BFS with a queue, one level per loop iteration.

</details>

<details><summary>2 · Key idea</summary>

Snapshot the queue size at the start of a level; that many pops belong to this level.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
q=[root]; while q: size=len(q); level=[]; repeat size: n=pop; level.add(n.val); push children; res.add(level)
```

</details>

<a id="199"></a>
### 199. Binary Tree Right Side View  🟡 ⭐

[LeetCode](https://leetcode.com/problems/binary-tree-right-side-view/)

<details><summary>1 · Pattern</summary>

BFS: last node of each level (or DFS visiting right first).

</details>

<details><summary>2 · Key idea</summary>

The right side view is exactly the last node you pop at each level.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
level-order; after each level add the last value
```

</details>

<a id="1448"></a>
### 1448. Count Good Nodes in Binary Tree  🟡 ⭐

[LeetCode](https://leetcode.com/problems/count-good-nodes-in-binary-tree/)

<details><summary>1 · Pattern</summary>

Pre-order DFS passing down the max value on the path.

</details>

<details><summary>2 · Key idea</summary>

A node is good if node.val >= max of its ancestors.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(n, mx): if !n 0; good = n.val>=mx; mx=max(mx,n.val); return good + dfs(n.l,mx) + dfs(n.r,mx)
```

</details>

<a id="98"></a>
### 98. Validate Binary Search Tree  🟡 ⭐

[LeetCode](https://leetcode.com/problems/validate-binary-search-tree/) · [reference solution](solved/0098-validate-binary-search-tree/)

<details><summary>1 · Pattern</summary>

DFS with (low, high) bounds (or in-order must be strictly increasing).

</details>

<details><summary>2 · Key idea</summary>

Comparing a node to its parent only is NOT enough: every node must respect all its ancestors.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
valid(n, lo, hi): if !n true; if !(lo<n.val<hi) false; return valid(n.l, lo, n.val) and valid(n.r, n.val, hi)
```

</details>

<a id="230"></a>
### 230. Kth Smallest Element in a BST  🟡 ⭐

[LeetCode](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)

<details><summary>1 · Pattern</summary>

In-order traversal visits a BST in sorted order.

</details>

<details><summary>2 · Key idea</summary>

Iterative in-order with a stack lets you stop as soon as you've popped k nodes.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
st=[]; cur=root; while: push all lefts; cur=pop; k--; if k==0 return cur.val; cur=cur.right
```

</details>

<a id="105"></a>
### 105. Construct Binary Tree from Preorder and Inorder Traversal  🟡 ⭐

[LeetCode](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

<details><summary>1 · Pattern</summary>

preorder[0] is the root; its position in inorder splits left/right subtrees.

</details>

<details><summary>2 · Key idea</summary>

Use a map value -> inorder index for O(1) splits; consume preorder left to right.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
build(l,r): if l>r null; v=pre[p++]; m=idx[v]; node.left=build(l,m-1); node.right=build(m+1,r)
```

</details>

<a id="124"></a>
### 124. Binary Tree Maximum Path Sum  🔴 ⭐

[LeetCode](https://leetcode.com/problems/binary-tree-maximum-path-sum/)

<details><summary>1 · Pattern</summary>

DFS returning the best downward 'arm', updating a global best with a split path.

</details>

<details><summary>2 · Key idea</summary>

Negative arms are useless: clamp them to 0.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
gain(n): if !n 0; L=max(gain(l),0); R=max(gain(r),0); best=max(best, n.val+L+R); return n.val+max(L,R)
```

</details>

<a id="297"></a>
### 297. Serialize and Deserialize Binary Tree  🔴 ⭐

[LeetCode](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/)

<details><summary>1 · Pattern</summary>

Pre-order with explicit null markers.

</details>

<details><summary>2 · Key idea</summary>

Writing '#' for null makes the pre-order string unambiguous.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
ser(n): if !n out '#'; out n.val, ser(l), ser(r). des(): v=next; if '#' null; node=new(v); node.l=des(); node.r=des()
```

</details>

<a id="94"></a>
### 94. Binary Tree Inorder Traversal  🟢 ➕

[LeetCode](https://leetcode.com/problems/binary-tree-inorder-traversal/)

<details><summary>1 · Pattern</summary>

Recursive, then iterative with an explicit stack.

</details>

<details><summary>2 · Key idea</summary>

Left, Node, Right. Iteratively: go left as far as possible pushing nodes, pop, visit, go right.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while cur or st: while cur: push cur; cur=cur.left; cur=pop; visit; cur=cur.right
```

</details>

<a id="144"></a>
### 144. Binary Tree Preorder Traversal  🟢 🎁

[LeetCode](https://leetcode.com/problems/binary-tree-preorder-traversal/)

<details><summary>1 · Pattern</summary>

Stack: push right before left.

</details>

<details><summary>2 · Key idea</summary>

Node, Left, Right. A stack pops last-in first, so push right first.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
st=[root]; while st: n=pop; visit; push n.right; push n.left
```

</details>

<a id="145"></a>
### 145. Binary Tree Postorder Traversal  🟢 🎁

[LeetCode](https://leetcode.com/problems/binary-tree-postorder-traversal/)

<details><summary>1 · Pattern</summary>

Reverse of a modified preorder (Node, Right, Left).

</details>

<details><summary>2 · Key idea</summary>

Visiting N-R-L and reversing gives L-R-N.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
st=[root]; while st: n=pop; out.add(n); push left; push right; return reversed(out)
```

</details>

<a id="101"></a>
### 101. Symmetric Tree  🟢 ➕

[LeetCode](https://leetcode.com/problems/symmetric-tree/)

<details><summary>1 · Pattern</summary>

Mirror comparison of two subtrees.

</details>

<details><summary>2 · Key idea</summary>

left.left mirrors right.right and left.right mirrors right.left.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
mirror(a,b): both null true; one null false; a.val==b.val and mirror(a.l,b.r) and mirror(a.r,b.l)
```

</details>

<a id="112"></a>
### 112. Path Sum  🟢 ➕

[LeetCode](https://leetcode.com/problems/path-sum/)

<details><summary>1 · Pattern</summary>

DFS subtracting the value as you go down.

</details>

<details><summary>2 · Key idea</summary>

Only leaves end a path: check remaining == leaf value at a leaf.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
has(n,t): if !n false; if leaf return t==n.val; return has(n.l,t-n.val) or has(n.r,t-n.val)
```

</details>

<a id="700"></a>
### 700. Search in a Binary Search Tree  🟢 🎁

[LeetCode](https://leetcode.com/problems/search-in-a-binary-search-tree/)

<details><summary>1 · Pattern</summary>

Walk down using BST order.

</details>

<details><summary>2 · Key idea</summary>

Go left if the target is smaller, right if bigger.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while n and n.val!=v: n = v<n.val ? n.left : n.right; return n
```

</details>

<a id="108"></a>
### 108. Convert Sorted Array to Binary Search Tree  🟢 ➕

[LeetCode](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/)

<details><summary>1 · Pattern</summary>

Divide and conquer: the middle element is the root.

</details>

<details><summary>2 · Key idea</summary>

Picking the middle each time keeps both sides the same size, so the tree is balanced.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
build(l,r): if l>r null; m=(l+r)/2; node(a[m]); left=build(l,m-1); right=build(m+1,r)
```

</details>

<a id="701"></a>
### 701. Insert into a Binary Search Tree  🟡 🎁

[LeetCode](https://leetcode.com/problems/insert-into-a-binary-search-tree/)

<details><summary>1 · Pattern</summary>

Walk down to a null spot.

</details>

<details><summary>2 · Key idea</summary>

The new value always becomes a leaf.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
ins(n,v): if !n return Node(v); if v<n.val n.left=ins(n.left,v) else n.right=ins(n.right,v); return n
```

</details>

<a id="450"></a>
### 450. Delete Node in a BST  🟡 ➕

[LeetCode](https://leetcode.com/problems/delete-node-in-a-bst/)

<details><summary>1 · Pattern</summary>

Three cases: leaf, one child, two children.

</details>

<details><summary>2 · Key idea</summary>

With two children, replace the value with the in-order successor (min of right subtree) and delete that successor.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if key<n.val recurse left... else: if !n.l return n.r; if !n.r return n.l; s=min(n.r); n.val=s.val; n.r=del(n.r,s.val)
```

</details>

<a id="113"></a>
### 113. Path Sum II  🟡 🎁

[LeetCode](https://leetcode.com/problems/path-sum-ii/)

<details><summary>1 · Pattern</summary>

DFS + backtracking path list.

</details>

<details><summary>2 · Key idea</summary>

Add the node, recurse, then remove it (undo) before returning.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(n,t): path.add(n.val); if leaf and t==n.val res.add(copy(path)); dfs children with t-n.val; path.removeLast()
```

</details>

<a id="103"></a>
### 103. Binary Tree Zigzag Level Order Traversal  🟡 🎁

[LeetCode](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/)

<details><summary>1 · Pattern</summary>

Level-order BFS, reverse every other level.

</details>

<details><summary>2 · Key idea</summary>

Track a boolean leftToRight that flips each level.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
BFS by level; if !leftToRight reverse(level); flip
```

</details>

<a id="236"></a>
### 236. Lowest Common Ancestor of a Binary Tree  🟡 ➕

[LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/)

<details><summary>1 · Pattern</summary>

Post-order: return p/q if found in a subtree.

</details>

<details><summary>2 · Key idea</summary>

If both subtrees return something, the current node is the LCA; else bubble up the non-null side.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
lca(n): if !n or n==p or n==q return n; L=lca(l); R=lca(r); if L and R return n; return L or R
```

</details>

<a id="662"></a>
### 662. Maximum Width of Binary Tree  🟡 🎁

[LeetCode](https://leetcode.com/problems/maximum-width-of-binary-tree/)

<details><summary>1 · Pattern</summary>

BFS with heap-style indices (i -> 2i, 2i+1).

</details>

<details><summary>2 · Key idea</summary>

Width of a level = lastIndex - firstIndex + 1. Re-base indices per level to avoid overflow.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
q of (node, idx); per level: first idx; width=max(width,last-first+1); children idx 2*(i-first), +1
```

</details>

<a id="114"></a>
### 114. Flatten Binary Tree to Linked List  🟡 🎁

[LeetCode](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/)

<details><summary>1 · Pattern</summary>

For each node, splice its left subtree between it and its right subtree.

</details>

<details><summary>2 · Key idea</summary>

Find the rightmost node of the left subtree and connect it to node.right.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
cur=root; while cur: if cur.left: p=rightmost(cur.left); p.right=cur.right; cur.right=cur.left; cur.left=null; cur=cur.right
```

</details>

<a id="173"></a>
### 173. Binary Search Tree Iterator  🟡 🎁

[LeetCode](https://leetcode.com/problems/binary-search-tree-iterator/)

<details><summary>1 · Pattern</summary>

Controlled iterative in-order with a stack.

</details>

<details><summary>2 · Key idea</summary>

Keep the left spine on a stack; next() pops and pushes the left spine of the popped node's right child.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pushLeft(n): while n: push n; n=n.left. next(): n=pop; pushLeft(n.right); return n.val
```

</details>

<a id="968"></a>
### 968. Binary Tree Cameras  🔴 🎁

[LeetCode](https://leetcode.com/problems/binary-tree-cameras/)

<details><summary>1 · Pattern</summary>

Greedy post-order with 3 states.

</details>

<details><summary>2 · Key idea</summary>

States: 0 = not covered, 1 = has camera, 2 = covered. Put cameras at parents of uncovered leaves.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dfs(n): if !n return 2; L,R; if L==0 or R==0: cams++; return 1; if L==1 or R==1 return 2; return 0. Root 0 -> +1
```

</details>
