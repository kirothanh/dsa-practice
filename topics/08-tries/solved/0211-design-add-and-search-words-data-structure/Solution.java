// The answer is class WordDictionary BELOW (tests first so `java Solution.java` runs them).
public class Solution {
    static void check(boolean got, boolean want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        WordDictionary d = new WordDictionary();
        d.addWord("bad"); d.addWord("dad"); d.addWord("mad");
        check(d.search("pad"), false);
        check(d.search("bad"), true);
        check(d.search(".ad"), true);
        check(d.search("b.."), true);
        check(d.search("..."), true);
        check(d.search("...."), false);
        check(d.search("ba"), false);
        System.out.println("All tests passed");
    }
}

class WordDictionary {
    private static class Node {
        Node[] next = new Node[26];
        boolean isEnd;
    }

    private final Node root = new Node();

    public void addWord(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            if (cur.next[c - 'a'] == null) cur.next[c - 'a'] = new Node();
            cur = cur.next[c - 'a'];
        }
        cur.isEnd = true;
    }

    public boolean search(String word) {
        return dfs(word, 0, root);
    }

    private boolean dfs(String w, int i, Node node) {
        if (i == w.length()) return node.isEnd;
        char c = w.charAt(i);
        if (c == '.') {
            for (Node child : node.next)                         // try every letter
                if (child != null && dfs(w, i + 1, child)) return true;
            return false;
        }
        Node child = node.next[c - 'a'];
        return child != null && dfs(w, i + 1, child);
    }
}
