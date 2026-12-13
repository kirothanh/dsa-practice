import unittest


class Solution:
    def isValid(self, s: str) -> bool:
        pair = {"(": ")", "[": "]", "{": "}"}
        st = []
        for c in s:
            if c in pair:
                st.append(pair[c])
            elif not st or st.pop() != c:
                return False
        return not st


class Test(unittest.TestCase):
    def test(self):
        for s, want in [("()", True), ("()[]{}", True), ("(]", False), ("{[()]}", True), ("((", False), ("]", False), ("([)]", False)]:
            self.assertEqual(Solution().isValid(s), want, s)


if __name__ == "__main__":
    unittest.main()
