# Hints: Linked List

Open one level at a time. Try for 10-15 minutes before opening the next level.

Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.

[← back to the theory](README.md)

<a id="206"></a>
### 206. Reverse Linked List  🟢 ⭐

[LeetCode](https://leetcode.com/problems/reverse-linked-list/) · [reference solution](solved/0206-reverse-linked-list/)

<details><summary>1 · Pattern</summary>

Three pointers: prev, curr, next.

</details>

<details><summary>2 · Key idea</summary>

Save curr.next, point curr.next back to prev, then advance both.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
prev=null; curr=head; while curr: nxt=curr.next; curr.next=prev; prev=curr; curr=nxt; return prev
```

</details>

<a id="21"></a>
### 21. Merge Two Sorted Lists  🟢 ⭐

[LeetCode](https://leetcode.com/problems/merge-two-sorted-lists/)

<details><summary>1 · Pattern</summary>

Dummy head + tail pointer.

</details>

<details><summary>2 · Key idea</summary>

Repeatedly attach the smaller head to tail; attach the leftover list at the end.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dummy; tail=dummy; while a and b: take smaller -> tail.next; advance; tail.next = a or b; return dummy.next
```

</details>

<a id="143"></a>
### 143. Reorder List  🟡 ⭐

[LeetCode](https://leetcode.com/problems/reorder-list/)

<details><summary>1 · Pattern</summary>

Find middle (fast/slow) + reverse 2nd half + merge alternately.

</details>

<details><summary>2 · Key idea</summary>

L0 L1 ... Ln becomes L0 Ln L1 Ln-1: the second half is consumed backwards.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
mid via slow/fast; second=reverse(slow.next); slow.next=null; weave first and second
```

</details>

<a id="19"></a>
### 19. Remove Nth Node From End of List  🟡 ⭐

[LeetCode](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)

<details><summary>1 · Pattern</summary>

Two pointers n apart + dummy head.

</details>

<details><summary>2 · Key idea</summary>

Move fast n+1 steps ahead from the dummy; when fast hits null, slow is right before the node to delete.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
dummy.next=head; fast=slow=dummy; repeat n+1: fast=fast.next; while fast: both step; slow.next=slow.next.next
```

</details>

<a id="138"></a>
### 138. Copy List with Random Pointer  🟡 ⭐

[LeetCode](https://leetcode.com/problems/copy-list-with-random-pointer/)

<details><summary>1 · Pattern</summary>

Hash map old node -> new node (two passes).

</details>

<details><summary>2 · Key idea</summary>

Pass 1 creates every copy; pass 2 wires next and random through the map.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
map={null:null}; for n: map[n]=Node(n.val); for n: map[n].next=map[n.next]; map[n].random=map[n.random]
```

</details>

<a id="2"></a>
### 2. Add Two Numbers  🟡 ⭐

[LeetCode](https://leetcode.com/problems/add-two-numbers/)

<details><summary>1 · Pattern</summary>

Grade-school addition with a carry, dummy head.

</details>

<details><summary>2 · Key idea</summary>

Digits are stored in reverse, so the heads are the ones digits.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while l1 or l2 or carry: s=v1+v2+carry; carry=s/10; tail.next=Node(s%10)
```

</details>

<a id="141"></a>
### 141. Linked List Cycle  🟢 ⭐

[LeetCode](https://leetcode.com/problems/linked-list-cycle/) · [reference solution](solved/0141-linked-list-cycle/)

<details><summary>1 · Pattern</summary>

Floyd's tortoise and hare.

</details>

<details><summary>2 · Key idea</summary>

If there is a cycle the fast pointer (2 steps) eventually laps the slow pointer (1 step).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
slow=fast=head; while fast and fast.next: slow=slow.next; fast=fast.next.next; if slow==fast return true; return false
```

</details>

<a id="287"></a>
### 287. Find the Duplicate Number  🟡 ⭐

[LeetCode](https://leetcode.com/problems/find-the-duplicate-number/)

<details><summary>1 · Pattern</summary>

Treat i -> nums[i] as a linked list; the duplicate is the cycle entrance (Floyd).

</details>

<details><summary>2 · Key idea</summary>

Phase 1 finds a meeting point inside the cycle. Phase 2: one pointer from start, one from meeting point, both 1 step; they meet at the entrance.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
slow=fast=0; do slow=a[slow]; fast=a[a[fast]] until equal; s2=0; while s2!=slow: s2=a[s2]; slow=a[slow]; return slow
```

</details>

<a id="146"></a>
### 146. LRU Cache  🟡 ⭐

[LeetCode](https://leetcode.com/problems/lru-cache/) · [reference solution](solved/0146-lru-cache/)

<details><summary>1 · Pattern</summary>

Hash map key -> node + doubly linked list ordered by recency.

</details>

<details><summary>2 · Key idea</summary>

The map gives O(1) lookup; the list gives O(1) move-to-front and evict-from-back.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
get: if key: move node to front; return val. put: update or insert at front; if size>cap: remove tail.prev and its key
```

</details>

<a id="23"></a>
### 23. Merge k Sorted Lists  🔴 ⭐

[LeetCode](https://leetcode.com/problems/merge-k-sorted-lists/)

<details><summary>1 · Pattern</summary>

Min-heap of list heads (or divide & conquer pairwise merging).

</details>

<details><summary>2 · Key idea</summary>

The heap always holds the smallest unmerged node of each list: O(N log k).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pq = heads; while pq: n=pop; tail.next=n; if n.next push n.next
```

</details>

<a id="25"></a>
### 25. Reverse Nodes in k-Group  🔴 ⭐

[LeetCode](https://leetcode.com/problems/reverse-nodes-in-k-group/)

<details><summary>1 · Pattern</summary>

Check k nodes exist, reverse that segment, reconnect, repeat.

</details>

<details><summary>2 · Key idea</summary>

Keep groupPrev (node before the group). After reversing, the old first node becomes the new groupPrev.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
while kth=getKth(groupPrev,k): groupNext=kth.next; reverse group pointing first to groupNext; tmp=groupPrev.next; groupPrev.next=kth; groupPrev=tmp
```

</details>

<a id="876"></a>
### 876. Middle of the Linked List  🟢 ➕

[LeetCode](https://leetcode.com/problems/middle-of-the-linked-list/)

<details><summary>1 · Pattern</summary>

Fast/slow pointers.

</details>

<details><summary>2 · Key idea</summary>

When fast reaches the end, slow is in the middle.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
slow=fast=head; while fast and fast.next: slow=slow.next; fast=fast.next.next; return slow
```

</details>

<a id="234"></a>
### 234. Palindrome Linked List  🟢 ➕

[LeetCode](https://leetcode.com/problems/palindrome-linked-list/)

<details><summary>1 · Pattern</summary>

Find middle + reverse second half + compare.

</details>

<details><summary>2 · Key idea</summary>

O(1) extra space: reverse the second half in place.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
mid=middle; second=reverse(mid); while second: if a.val!=second.val return false; advance both
```

</details>

<a id="203"></a>
### 203. Remove Linked List Elements  🟢 🎁

[LeetCode](https://leetcode.com/problems/remove-linked-list-elements/)

<details><summary>1 · Pattern</summary>

Dummy head.

</details>

<details><summary>2 · Key idea</summary>

The dummy lets you delete the real head with the same code as any other node.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
cur=dummy; while cur.next: if cur.next.val==v cur.next=cur.next.next else cur=cur.next
```

</details>

<a id="83"></a>
### 83. Remove Duplicates from Sorted List  🟢 🎁

[LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-list/)

<details><summary>1 · Pattern</summary>

Skip equal neighbours.

</details>

<details><summary>2 · Key idea</summary>

Duplicates are adjacent in a sorted list.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
cur=head; while cur and cur.next: if cur.val==cur.next.val cur.next=cur.next.next else cur=cur.next
```

</details>

<a id="160"></a>
### 160. Intersection of Two Linked Lists  🟢 ➕

[LeetCode](https://leetcode.com/problems/intersection-of-two-linked-lists/)

<details><summary>1 · Pattern</summary>

Two pointers that switch lists at the end.

</details>

<details><summary>2 · Key idea</summary>

Both pointers walk lenA + lenB steps in total, so they line up at the intersection (or both reach null).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
a=headA,b=headB; while a!=b: a = a ? a.next : headB; b = b ? b.next : headA; return a
```

</details>

<a id="142"></a>
### 142. Linked List Cycle II  🟡 ➕

[LeetCode](https://leetcode.com/problems/linked-list-cycle-ii/)

<details><summary>1 · Pattern</summary>

Floyd phase 2.

</details>

<details><summary>2 · Key idea</summary>

distance(head -> entrance) == distance(meeting point -> entrance) going forward.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
find meeting point; p=head; while p!=slow: p=p.next; slow=slow.next; return p
```

</details>

<a id="92"></a>
### 92. Reverse Linked List II  🟡 🎁

[LeetCode](https://leetcode.com/problems/reverse-linked-list-ii/)

<details><summary>1 · Pattern</summary>

Dummy + walk to left-1 + head-insertion reversal.

</details>

<details><summary>2 · Key idea</summary>

Repeatedly move the node after 'curr' to the front of the sublist.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
pre=node before left; cur=pre.next; repeat right-left: nxt=cur.next; cur.next=nxt.next; nxt.next=pre.next; pre.next=nxt
```

</details>

<a id="24"></a>
### 24. Swap Nodes in Pairs  🟡 🎁

[LeetCode](https://leetcode.com/problems/swap-nodes-in-pairs/)

<details><summary>1 · Pattern</summary>

Dummy + rewire pairs.

</details>

<details><summary>2 · Key idea</summary>

For prev -> a -> b -> next make prev -> b -> a -> next.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
prev=dummy; while prev.next and prev.next.next: a,b; prev.next=b; a.next=b.next; b.next=a; prev=a
```

</details>

<a id="61"></a>
### 61. Rotate List  🟡 🎁

[LeetCode](https://leetcode.com/problems/rotate-list/)

<details><summary>1 · Pattern</summary>

Make it a ring, then cut.

</details>

<details><summary>2 · Key idea</summary>

Compute length, connect tail to head, new tail is at length - k%length - 1.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
len, tail; tail.next=head; steps=len-k%len; walk steps from tail; newHead=t.next; t.next=null
```

</details>

<a id="707"></a>
### 707. Design Linked List  🟡 🎁

[LeetCode](https://leetcode.com/problems/design-linked-list/)

<details><summary>1 · Pattern</summary>

Dummy (sentinel) head + size counter.

</details>

<details><summary>2 · Key idea</summary>

Every operation walks to the node before index i.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
addAtIndex(i,v): if i>size return; prev=walk(i); insert after prev; size++
```

</details>

<a id="86"></a>
### 86. Partition List  🟡 🎁

[LeetCode](https://leetcode.com/problems/partition-list/)

<details><summary>1 · Pattern</summary>

Two dummy lists: less and greater-or-equal.

</details>

<details><summary>2 · Key idea</summary>

Append each node to one of them, then join.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
for node: append to (val<x ? less : ge); ge.tail.next=null; less.tail.next=geDummy.next
```

</details>

<a id="148"></a>
### 148. Sort List  🟡 🎁

[LeetCode](https://leetcode.com/problems/sort-list/)

<details><summary>1 · Pattern</summary>

Merge sort on a linked list.

</details>

<details><summary>2 · Key idea</summary>

Split at the middle (fast/slow), sort both halves, merge (as in #21).

</details>

<details><summary>3 · Pseudo-code</summary>

```text
if !head or !head.next return head; mid split; return merge(sort(left), sort(right))
```

</details>

<a id="460"></a>
### 460. LFU Cache  🔴 🎁

[LeetCode](https://leetcode.com/problems/lfu-cache/)

<details><summary>1 · Pattern</summary>

Map key -> node, map freq -> doubly linked list (LRU order), track minFreq.

</details>

<details><summary>2 · Key idea</summary>

Touching a key moves it from list[f] to list[f+1]; evict from list[minFreq]'s tail.

</details>

<details><summary>3 · Pseudo-code</summary>

```text
touch(node): remove from freq list; if list empty and f==minFreq minFreq++; add to list[f+1]
```

</details>
