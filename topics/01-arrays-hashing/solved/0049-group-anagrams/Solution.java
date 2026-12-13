import java.util.*;

public class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String w : strs) {
            int[] cnt = new int[26];
            for (char c : w.toCharArray()) cnt[c - 'a']++;
            StringBuilder key = new StringBuilder();
            for (int x : cnt) key.append(x).append('#');      // e.g. "1#0#0#...": unambiguous
            groups.computeIfAbsent(key.toString(), k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(groups.values());
    }

    // ---------------------------------------------------------------- tests
    static String normalize(List<List<String>> groups) {          // order of groups/words doesn't matter
        List<String> parts = new ArrayList<>();
        for (List<String> g : groups) { List<String> c = new ArrayList<>(g); Collections.sort(c); parts.add(c.toString()); }
        Collections.sort(parts);
        return parts.toString();
    }
    static void check(String got, String want) { if (!got.equals(want)) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(normalize(s.groupAnagrams(new String[]{"eat", "tea", "tan", "ate", "nat", "bat"})), "[[ate, eat, tea], [bat], [nat, tan]]");
        check(normalize(s.groupAnagrams(new String[]{""})), "[[]]");
        check(normalize(s.groupAnagrams(new String[]{"a"})), "[[a]]");
        check(normalize(s.groupAnagrams(new String[]{"ab", "ba", "abc"})), "[[ab, ba], [abc]]");
        System.out.println("All tests passed");
    }
}
