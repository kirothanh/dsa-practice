// The answer is class Trie BELOW. `java Solution.java` runs the first class in the file, so the tests come first.
public class Solution {
    static void check(boolean got, boolean want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Trie t = new Trie();
        t.insert("apple");
        check(t.search("apple"), true);
        check(t.search("app"), false);
        check(t.startsWith("app"), true);
        t.insert("app");
        check(t.search("app"), true);
        check(t.startsWith("b"), false);
        check(t.search("apples"), false);
        System.out.println("All tests passed");
    }
}

class Trie {
    private static class Node {
        Node[] next = new Node[26];
        boolean isEnd;
    }

    private final Node root = new Node();

    public void insert(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (cur.next[i] == null) cur.next[i] = new Node();
            cur = cur.next[i];
        }
        cur.isEnd = true;
    }

    public boolean search(String word) {
        Node n = walk(word);
        return n != null && n.isEnd;          // must END a word here
    }

    public boolean startsWith(String prefix) {
        return walk(prefix) != null;          // the path just has to exist
    }

    private Node walk(String s) {             // follow s from the root; null if it falls off
        Node cur = root;
        for (char c : s.toCharArray()) {
            cur = cur.next[c - 'a'];
            if (cur == null) return null;
        }
        return cur;
    }
}
