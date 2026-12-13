import java.util.*;

public class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> last = new HashMap<>();   // char -> last index seen
        int l = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (last.containsKey(c) && last.get(c) >= l) l = last.get(c) + 1;  // jump past the duplicate
            last.put(c, r);
            best = Math.max(best, r - l + 1);
        }
        return best;
    }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.lengthOfLongestSubstring("abcabcbb"), 3);
        check(s.lengthOfLongestSubstring("bbbbb"), 1);
        check(s.lengthOfLongestSubstring("pwwkew"), 3);
        check(s.lengthOfLongestSubstring(""), 0);
        check(s.lengthOfLongestSubstring("dvdf"), 3);
        check(s.lengthOfLongestSubstring("abba"), 2);
        System.out.println("All tests passed");
    }
}
