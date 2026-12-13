import java.util.*;

public class Solution {
    public boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') st.push(')');            // push the closer we now expect
            else if (c == '[') st.push(']');
            else if (c == '{') st.push('}');
            else if (st.isEmpty() || st.pop() != c) return false;
        }
        return st.isEmpty();
    }

    static void check(boolean got, boolean want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.isValid("()"), true);
        check(s.isValid("()[]{}"), true);
        check(s.isValid("(]"), false);
        check(s.isValid("{[()]}"), true);
        check(s.isValid("(("), false);
        check(s.isValid("]"), false);
        check(s.isValid("([)]"), false);
        System.out.println("All tests passed");
    }
}
