public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;     // same node object, not same value
        }
        return false;
    }

    // build a list, linking the tail to index pos (-1 = no cycle)
    static ListNode build(int[] v, int pos) {
        ListNode d = new ListNode(0), t = d, target = null;
        for (int i = 0; i < v.length; i++) { t = t.next = new ListNode(v[i]); if (i == pos) target = t; }
        t.next = target;
        return d.next;
    }
    static void check(boolean got, boolean want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.hasCycle(build(new int[]{3, 2, 0, -4}, 1)), true);
        check(s.hasCycle(build(new int[]{1, 2}, 0)), true);
        check(s.hasCycle(build(new int[]{1}, -1)), false);
        check(s.hasCycle(build(new int[]{1, 2, 3, 4, 5}, -1)), false);
        check(s.hasCycle(null), false);
        System.out.println("All tests passed");
    }
}

class ListNode {
    int val; ListNode next;
    ListNode(int val) { this.val = val; }
}
