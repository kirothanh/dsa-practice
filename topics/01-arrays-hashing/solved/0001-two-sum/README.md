# 1. Two Sum · 🟢 Easy · ⭐ NeetCode 150

[LeetCode](https://leetcode.com/problems/two-sum/) · Topic: [Arrays & Hashing](../../README.md) · ▶ [Visualizer](https://kirothanh.github.io/dsa-practice/viz.html?id=two-sum-hashmap) · ✍️ Try it first: [practice](../../practice/0001-two-sum/)

## Problem in one sentence
Return the indices of the two numbers in `nums` that add up to `target` (exactly one answer exists; an element can't be used twice).

## From brute force to optimal
| Idea | Time | Space |
|---|---|---|
| Check every pair `(i, j)` | O(n²) | O(1) |
| Sort + two pointers (must remember original indices) | O(n log n) | O(n) |
| **One pass with a hash map value → index** | **O(n)** | O(n) |

**Key insight:** for each `x` the partner is fully determined: `target - x`. A hash map answers "have I seen it?" in O(1).

## Walkthrough
```text
nums = [3, 8, 11, 2, 7], target = 9
i  x   need   seen before the check        result
0  3   6      {}                           store 3→0
1  8   1      {3:0}                        store 8→1
2  11  -2     {3:0, 8:1}                   store 11→2
3  2   7      {3:0, 8:1, 11:2}             store 2→3
4  7   2      {..., 2:3}                   2 found → return [3, 4]
```
We check **before** inserting `x`, so `x` can never pair with itself (e.g. `nums=[3,4], target=6` must not return `[0,0]`).

## Complexity
O(n) time (each lookup/insert is O(1) average), O(n) space for the map.

## Code
[Java](Solution.java) · [JavaScript](solution.js) · [Python](solution.py). Run the tests: `./run.sh test 1`

## Takeaways
* "Find a pair with property P" → store what you've seen and look up the **complement**.
* The same trick powers 3Sum (with sorting), Subarray Sum Equals K (prefix sums) and many more.
