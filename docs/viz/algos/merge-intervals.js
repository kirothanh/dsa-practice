V.register({
  id: "merge-intervals",
  title: "Merge Intervals on a timeline",
  topic: "16-intervals",
  intro: `<p>After <b>sorting by start</b>, overlapping intervals are adjacent. Compare each interval with the <b>last merged</b> one:
if it starts before (or exactly when) the last one ends, they overlap, so extend the end; otherwise begin a new merged interval. O(n log n) for the sort.</p>`,
  inputs: [{ name: "iv", label: "intervals (JSON)", type: "json", value: "[[8,10],[1,3],[2,6],[15,18],[17,20],[6,7]]", wide: true }],
  code: [
    "sort intervals by start",
    "merged = []",
    "for [s, e] in intervals:",
    "  if merged and s <= merged.last.end:",
    "    merged.last.end = max(merged.last.end, e)   // overlap",
    "  else:",
    "    merged.add([s, e])                          // gap",
    "return merged",
  ],
  validate: ({ iv }) => (!Array.isArray(iv) || iv.some((x) => !Array.isArray(x) || x.length !== 2 || x[0] > x[1]) ? "Use [[start,end], ...] with start <= end" : iv.length > 12 ? "At most 12 intervals" : undefined),
  run({ iv }, S) {
    const a = iv.map((x) => x.slice());
    const min = Math.min(...a.map((x) => x[0])), max = Math.max(...a.map((x) => x[1]));
    const merged = [];
    const snap = (cur, cls, mcls, marker) => [
      { type: "intervals", label: "input", items: a.map(([s, e], k) => ({ s, e, cls: k === cur ? cls || "cur" : k < cur ? "dim" : "" })), min, max, marker },
      { type: "intervals", label: "merged", items: merged.map(([s, e], k) => ({ s, e, cls: k === merged.length - 1 ? mcls || "ok" : "ok" })), min, max },
    ];
    S.step(1, "Unsorted input.", snap(-1));
    a.sort((x, y) => x[0] - y[0]);
    S.step(1, "Sorted by start time: overlaps are now neighbours.", snap(-1));
    a.forEach(([s, e], k) => {
      S.step(3, `Next interval [${s}, ${e}].`, snap(k, "cur", "ok", s));
      if (merged.length && s <= merged[merged.length - 1][1]) {
        const last = merged[merged.length - 1];
        S.step(4, `${s} ≤ last end ${last[1]}: overlap.`, snap(k, "win", "win", s));
        last[1] = Math.max(last[1], e);
        S.step(5, `Extend the last merged interval to [${last[0]}, ${last[1]}].`, snap(k, "ok", "cur"));
      } else {
        merged.push([s, e]);
        S.step(7, merged.length === 1 ? "First interval: start the merged list." : `${s} > last end ${merged[merged.length - 2][1]}: there's a gap, so start a new merged interval.`, snap(k, "ok", "cur"));
      }
    });
    S.step(8, `Result: <b>${JSON.stringify(merged)}</b>.`, snap(a.length));
  },
});
