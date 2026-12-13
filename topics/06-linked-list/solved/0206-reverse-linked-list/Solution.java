import java.util.*;

public class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, cur = head;
        while (cur != null) {
            ListNode next = cur.next;   // 1. remember the rest
            cur.next = prev;            // 2. flip the arrow
            prev = cur;                 // 3. advance both pointers
            cur = next;
        }
        return prev;
    }

    public ListNode reverseRecursive(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode newHead = reverseRecursive(head.next);
        head.next.next = head;
        head.next = null;
        return newHead;
    }

    // ---------------------------------------------------------------- tests
    static ListNode build(int... v) { ListNode d = new ListNode(0), t = d; for (int x : v) t = t.next = new ListNode(x); return d.next; }
    static String str(ListNode n) { List<Integer> l = new ArrayList<>(); for (; n != null; n = n.next) l.add(n.val); return l.toString(); }
    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(str(s.reverseList(build(1, 2, 3, 4, 5))), "[5, 4, 3, 2, 1]");
        check(str(s.reverseList(build(1, 2))), "[2, 1]");
        check(str(s.reverseList(build())), "[]");
        check(str(s.reverseRecursive(build(1, 2, 3))), "[3, 2, 1]");
        System.out.println("All tests passed");
    }
}

class ListNode {
    int val; ListNode next;
    ListNode(int val) { this.val = val; }
}
