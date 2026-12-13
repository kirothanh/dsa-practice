from collections import defaultdict
from typing import List
import unittest


class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = defaultdict(list)
        for w in strs:
            cnt = [0] * 26
            for c in w:
                cnt[ord(c) - ord("a")] += 1
            groups[tuple(cnt)].append(w)  # tuples are hashable, lists are not
        return list(groups.values())


class Test(unittest.TestCase):
    def test(self):
        norm = lambda g: sorted(sorted(x) for x in g)
        s = Solution()
        self.assertEqual(norm(s.groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])), [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]])
        self.assertEqual(norm(s.groupAnagrams([""])), [[""]])
        self.assertEqual(norm(s.groupAnagrams(["a"])), [["a"]])


if __name__ == "__main__":
    unittest.main()
