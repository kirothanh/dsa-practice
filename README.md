# DSA Practice: a visual, NeetCode-style LeetCode roadmap

**🌐 Website (roadmap, progress tracker, 16-week plan, 36 interactive visualizers): https://kirothanh.github.io/dsa-practice/**

A complete practice plan that follows the [NeetCode roadmap](https://neetcode.io/roadmap) order, with more problems per pattern and
**theory first** for every topic: explanations, ASCII/Mermaid diagrams, templates in **Java · JavaScript · Python**, and
**step-by-step interactive visualizations** you can run on your own inputs.

| | |
|---|---|
| Topics | 18 (+ a foundations primer) |
| Problems | 332: ⭐ NeetCode 150 · ➕ 66 core extras · 🎁 116 bonus |
| Reference solutions | 47 representative problems, each in Java, JavaScript and Python **with tests** and a walkthrough |
| Visualizers | 36 (play / step / rewind, editable inputs, highlighted pseudo-code) |
| Schedule | 16 weeks · Mon–Fri new problems (~1.5–2 h) · Sat review · Sun rest |
| Review | spaced repetition after 3 / 10 / 30 days, re-solved in JS → Python → JS |

---

## How to use this repo

1. **Start here:** [Foundations: complexity & how to practice](topics/00-foundations/README.md).
2. Open the [16-week plan](https://kirothanh.github.io/dsa-practice/plan.html) and set your start date. It shows today's problems and due reviews.
3. For each topic:
   1. Read the topic's **theory** (`topics/<topic>/README.md`) and play with its **visualizers**.
   2. Study the ✅ **reference solutions** of the representative problems (try them yourself first!).
   3. Solve the rest **in Java** on LeetCode. Stuck? Open [hints](topics/01-arrays-hashing/HINTS.md) one level at a time (pattern → key idea → pseudo-code).
   4. Paste your accepted code into `topics/<topic>/practice/<problem>/Solution.java` and fill in the complexity notes. Commit.
   5. Tick it on the website: it schedules the reviews.
4. **Review days:** re-solve due problems from scratch in JavaScript / Python: `./run.sh new 1 js` creates the file next to your Java solution.
   Syntax help: [CHEATSHEET.md](CHEATSHEET.md).

## Roadmap

```mermaid
graph TD
    A[1 Arrays & Hashing] --> B[2 Two Pointers]
    A --> D[4 Stack]
    B --> E[5 Binary Search]
    B --> C[3 Sliding Window]
    B --> F[6 Linked List]
    E --> G[7 Trees]
    F --> G
    G --> H[8 Tries]
    G --> I[9 Heap / PQ]
    G --> J[10 Backtracking]
    I --> P[16 Intervals]
    I --> O[15 Greedy]
    I --> L[12 Advanced Graphs]
    J --> K[11 Graphs]
    J --> M[13 1-D DP]
    K --> L
    K --> N[14 2-D DP]
    M --> N
    M --> Q[17 Bit Manipulation]
    K --> R[18 Math & Geometry]
    Q --> R
```

<!-- TOPICS:START -->
| # | Topic | Problems | ⭐ / ➕ / 🎁 | Interactive visualizers |
|---:|---|---:|:---:|---|
| 1 | [Arrays & Hashing](topics/01-arrays-hashing/README.md) | 22 | 9 / 4 / 9 | [Two Sum with a hash map](https://kirothanh.github.io/dsa-practice/viz.html?id=two-sum-hashmap) · [Prefix sum & product except self](https://kirothanh.github.io/dsa-practice/viz.html?id=prefix-sum) |
| 2 | [Two Pointers](topics/02-two-pointers/README.md) | 16 | 5 / 4 / 7 | [Opposite-end pointers (Two Sum II / Container)](https://kirothanh.github.io/dsa-practice/viz.html?id=two-pointers) · [Trapping Rain Water with two pointers](https://kirothanh.github.io/dsa-practice/viz.html?id=trapping-rain-water) |
| 3 | [Sliding Window](topics/03-sliding-window/README.md) | 16 | 6 / 3 / 7 | [Variable window: Longest Substring Without Repeating](https://kirothanh.github.io/dsa-practice/viz.html?id=sliding-window) · [Shrinking window: Minimum Window Substring](https://kirothanh.github.io/dsa-practice/viz.html?id=min-window) |
| 4 | [Stack](topics/04-stack/README.md) | 18 | 7 / 4 / 7 | [Matching brackets with a stack](https://kirothanh.github.io/dsa-practice/viz.html?id=valid-parentheses) · [Monotonic stack: Daily Temperatures](https://kirothanh.github.io/dsa-practice/viz.html?id=monotonic-stack) |
| 5 | [Binary Search](topics/05-binary-search/README.md) | 17 | 7 / 4 / 6 | [Binary search & lower bound](https://kirothanh.github.io/dsa-practice/viz.html?id=binary-search) · [Search in a rotated sorted array](https://kirothanh.github.io/dsa-practice/viz.html?id=rotated-search) |
| 6 | [Linked List](topics/06-linked-list/README.md) | 24 | 11 / 4 / 9 | [Reverse a linked list (prev / curr / next)](https://kirothanh.github.io/dsa-practice/viz.html?id=reverse-list) · [Fast & slow pointers: middle and cycle detection](https://kirothanh.github.io/dsa-practice/viz.html?id=fast-slow) |
| 7 | [Trees](topics/07-trees/README.md) | 31 | 15 / 6 / 10 | [Pre / In / Post-order DFS and level-order BFS](https://kirothanh.github.io/dsa-practice/viz.html?id=tree-traversals) · [Recursion with a call stack: max depth & diameter](https://kirothanh.github.io/dsa-practice/viz.html?id=tree-recursion) · [Validate BST with (low, high) bounds](https://kirothanh.github.io/dsa-practice/viz.html?id=validate-bst) |
| 8 | [Tries](topics/08-tries/README.md) | 8 | 3 / 3 / 2 | [Trie insert / search / startsWith](https://kirothanh.github.io/dsa-practice/viz.html?id=trie) |
| 9 | [Heap / Priority Queue](topics/09-heap/README.md) | 16 | 7 / 3 / 6 | [Min-heap push / pop (sift up / sift down)](https://kirothanh.github.io/dsa-practice/viz.html?id=heap) |
| 10 | [Backtracking](topics/10-backtracking/README.md) | 18 | 9 / 3 / 6 | [Decision tree: Subsets & Combination Sum](https://kirothanh.github.io/dsa-practice/viz.html?id=subsets) · [N-Queens with pruning](https://kirothanh.github.io/dsa-practice/viz.html?id=n-queens) |
| 11 | [Graphs](topics/11-graphs/README.md) | 27 | 13 / 5 / 9 | [Grid DFS / BFS: Number of Islands](https://kirothanh.github.io/dsa-practice/viz.html?id=grid-islands) · [BFS vs DFS on an adjacency list](https://kirothanh.github.io/dsa-practice/viz.html?id=graph-traversal) · [Topological sort (Kahn's algorithm)](https://kirothanh.github.io/dsa-practice/viz.html?id=topo-sort) · [Union-Find with path compression & union by rank](https://kirothanh.github.io/dsa-practice/viz.html?id=union-find) |
| 12 | [Advanced Graphs](topics/12-advanced-graphs/README.md) | 13 | 6 / 2 / 5 | [Dijkstra's shortest path with a min-heap](https://kirothanh.github.io/dsa-practice/viz.html?id=dijkstra) · [Minimum spanning tree: Kruskal + Union-Find](https://kirothanh.github.io/dsa-practice/viz.html?id=kruskal) |
| 13 | [1-D Dynamic Programming](topics/13-1d-dp/README.md) | 22 | 12 / 3 / 7 | [From recursion tree to memo to table: House Robber](https://kirothanh.github.io/dsa-practice/viz.html?id=dp-1d) · [Coin Change table filling](https://kirothanh.github.io/dsa-practice/viz.html?id=coin-change) |
| 14 | [2-D Dynamic Programming](topics/14-2d-dp/README.md) | 22 | 11 / 4 / 7 | [Grid DP: Unique Paths / Minimum Path Sum](https://kirothanh.github.io/dsa-practice/viz.html?id=unique-paths) · [Two-string DP: LCS & Edit Distance](https://kirothanh.github.io/dsa-practice/viz.html?id=lcs) |
| 15 | [Greedy](topics/15-greedy/README.md) | 17 | 8 / 4 / 5 | [Kadane's algorithm: Maximum Subarray](https://kirothanh.github.io/dsa-practice/viz.html?id=kadane) · [Jump Game: farthest reach](https://kirothanh.github.io/dsa-practice/viz.html?id=jump-game) |
| 16 | [Intervals](topics/16-intervals/README.md) | 13 | 6 / 3 / 4 | [Merge Intervals on a timeline](https://kirothanh.github.io/dsa-practice/viz.html?id=merge-intervals) · [Meeting Rooms II: sweep line with a min-heap](https://kirothanh.github.io/dsa-practice/viz.html?id=meeting-rooms) |
| 17 | [Bit Manipulation](topics/17-bit-manipulation/README.md) | 15 | 7 / 3 / 5 | [Bit operations playground: XOR, n & (n-1), shifts](https://kirothanh.github.io/dsa-practice/viz.html?id=bits) |
| 18 | [Math & Geometry](topics/18-math-geometry/README.md) | 17 | 8 / 4 / 5 | [Rotate Image: transpose + reverse](https://kirothanh.github.io/dsa-practice/viz.html?id=rotate-matrix) · [Spiral Matrix: shrinking boundaries](https://kirothanh.github.io/dsa-practice/viz.html?id=spiral-matrix) |
| | **Total** | **332** | | **36 visualizers** |
<!-- TOPICS:END -->

## Repository layout

```text
topics/
  00-foundations/README.md          Big-O, recursion, how to practice, spaced repetition
  01-arrays-hashing/
    README.md                       theory + visualizer links + problem table (table is generated)
    HINTS.md                        3-level hints for every problem (generated)
    solved/0001-two-sum/            reference solution: README walkthrough + Java / JS / Python with tests
    practice/0217-contains-duplicate/Solution.java   ← your solution goes here
  ...
data/topics/*.json                  single source of truth: problems, tiers, hints, visualizers
docs/                               the GitHub Pages website (plain HTML/JS, no build step)
  viz/engine.js + viz/algos/*.js    the visualizer engine and the 36 algorithms
scripts/build.py                    regenerates tables, hints, stubs, website data and the schedule
run.sh                              helper commands (below)
CHEATSHEET.md                       Java ↔ JavaScript ↔ Python syntax for LeetCode
```

## Commands

```bash
./run.sh test 1            # run the reference tests for problem 1 in every language available
./run.sh test 1 java       # ... only Java (java / js / py)
./run.sh test-all          # run every reference test
./run.sh new 217 js        # create practice/0217-.../solution.js for a review day (or py)
./run.sh where 217         # print the folder of problem 217
./run.sh build             # regenerate generated files after editing data/topics/*.json
```
Requirements: JDK 17+ (single-file `java Solution.java`), Python 3.8+, Node 18+ for JavaScript (`node:test`). No other dependencies.

## Progress tracking
Progress lives in your browser's localStorage on the website. Use **Export progress** on the home page to back it up (you can commit the JSON
to this repo) and **Import** to restore it on another device.

## Legend
⭐ NeetCode 150 · ➕ core extra (scheduled) · 🎁 bonus (optional) · 🟢 Easy · 🟡 Medium · 🔴 Hard · 🔒 LeetCode premium (a free LintCode equivalent is linked)
