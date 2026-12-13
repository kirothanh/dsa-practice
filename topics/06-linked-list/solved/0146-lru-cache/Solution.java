import java.util.*;

// The answer is class LRUCache BELOW. `java Solution.java` runs the first class in the file, so the tests come first.
public class Solution {
    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        LRUCache c = new LRUCache(2);
        c.put(1, 1); c.put(2, 2);
        check(c.get(1), 1);
        c.put(3, 3);                 // evicts 2
        check(c.get(2), -1);
        c.put(4, 4);                 // evicts 1
        check(c.get(1), -1);
        check(c.get(3), 3);
        check(c.get(4), 4);

        LRUCache d = new LRUCache(2);
        d.put(2, 1); d.put(2, 2);    // update existing
        check(d.get(2), 2);
        d.put(1, 1); d.put(4, 1);    // evicts 2
        check(d.get(2), -1);
        System.out.println("All tests passed");
    }
}

class LRUCache {
    private static class Node {
        int key, val; Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0), tail = new Node(0, 0);   // dummies: head ⇄ ... ⇄ tail

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {
        Node n = map.get(key);
        if (n == null) return -1;
        remove(n);
        addFront(n);                // now most recently used
        return n.val;
    }

    public void put(int key, int value) {
        Node n = map.get(key);
        if (n != null) {
            n.val = value;
            remove(n);
            addFront(n);
            return;
        }
        n = new Node(key, value);
        map.put(key, n);
        addFront(n);
        if (map.size() > capacity) {
            Node lru = tail.prev;   // least recently used
            remove(lru);
            map.remove(lru.key);
        }
    }

    private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }
    private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }
}
