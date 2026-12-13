public class Solution {
    public String minWindow(String s, String t) {
        int[] need = new int[128], win = new int[128];
        int required = 0;
        for (char c : t.toCharArray()) if (need[c]++ == 0) required++;
        int have = 0, l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (++win[c] == need[c]) have++;                // c just met its requirement
            while (have == required) {                      // valid: record, then shrink
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
                char d = s.charAt(l++);
                if (win[d]-- == need[d]) have--;            // d drops below its requirement
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);
    }

    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.minWindow("ADOBECODEBANC", "ABC"), "BANC");
        check(s.minWindow("a", "a"), "a");
        check(s.minWindow("a", "aa"), "");
        check(s.minWindow("aa", "aa"), "aa");
        check(s.minWindow("ab", "b"), "b");
        System.out.println("All tests passed");
    }
}
