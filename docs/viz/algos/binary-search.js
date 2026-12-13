V.register({
  id: "binary-search",
  title: "Binary search & lower bound",
  topic: "05-binary-search",
  intro: `<p>Each comparison with the middle element throws away half of the remaining range: <b>O(log n)</b>.</p>
<ul><li><code>mode = exact</code>: closed interval <code>[lo, hi]</code>, loop while <code>lo &lt;= hi</code>.</li>
<li><code>mode = lower</code>: <i>lower bound</i> = first index with <code>a[i] &gt;= target</code>; half-open <code>[lo, hi)</code>, loop while <code>lo &lt; hi</code>.
This template also powers "binary search on the answer" (Koko, ship capacity...): replace <code>a[mid] &gt;= target</code> with <code>feasible(mid)</code>.</li></ul>`,
  inputs: [
    { name: "mode", label: "mode (exact | lower)", type: "string", value: "exact" },
    { name: "nums", label: "sorted nums", type: "array", value: "-1, 0, 3, 5, 9, 12, 15, 21, 30", wide: true },
    { name: "target", label: "target", type: "number", value: "15" },
  ],
  presets: [{ label: "Not found", values: { mode: "exact", target: "4" } }, { label: "Lower bound of 10", values: { mode: "lower", target: "10" } }],
  code: (inp) => inp.mode.trim() === "lower" ? [
    "lo = 0, hi = n            // answer is in [lo, hi]",
    "while lo < hi:",
    "  mid = lo + (hi - lo) / 2",
    "  if a[mid] >= target: hi = mid   // mid could be the answer",
    "  else: lo = mid + 1",
    "return lo                  // first index with a[i] >= target",
  ] : [
    "lo = 0, hi = n - 1",
    "while lo <= hi:",
    "  mid = lo + (hi - lo) / 2   // avoids overflow",
    "  if a[mid] == target: return mid",
    "  if a[mid] < target: lo = mid + 1",
    "  else: hi = mid - 1",
    "return -1",
  ],
  validate: ({ mode, nums }) => {
    if (!["exact", "lower"].includes(mode.trim())) return "mode must be exact or lower";
    if (nums.length > 18) return "Use at most 18 numbers";
    if (nums.some((x, i) => i && x < nums[i - 1])) return "nums must be sorted";
  },
  run({ mode, nums, target }, S) {
    const lower = mode.trim() === "lower";
    let lo = 0, hi = lower ? nums.length : nums.length - 1;
    const snap = (mid, cls) => {
      const c = {};
      nums.forEach((_, i) => { if (i < lo || i > (lower ? hi - 1 : hi)) c[i] = "dim"; });
      const ptr = { lo, hi };
      if (mid != null) ptr.mid = mid;
      return [{ type: "array", label: "nums", values: nums, pointers: ptr, cls: { ...c, ...cls } }, { type: "vars", values: { lo, hi, mid: mid == null ? "-" : mid, "a[mid]": mid == null || mid >= nums.length ? "-" : nums[mid], target, "range size": Math.max(0, (lower ? hi : hi + 1) - lo) } }];
    };
    S.step(1, lower ? "Search space [0, n]: the answer can be n if every element is smaller." : "Search space is the whole array.", snap(null, {}));
    let steps = 0;
    while (lower ? lo < hi : lo <= hi) {
      steps++;
      const mid = lo + Math.floor((hi - lo) / 2);
      S.step(3, `mid = ${lo} + (${hi} - ${lo}) / 2 = <b>${mid}</b>, a[mid] = ${nums[mid]}.`, snap(mid, { [mid]: "cur" }));
      if (lower) {
        if (nums[mid] >= target) { S.step(4, `${nums[mid]} >= ${target}: mid might be the answer, keep it: hi = ${mid}.`, snap(mid, { [mid]: "win" })); hi = mid; }
        else { S.step(5, `${nums[mid]} < ${target}: answer is right of mid: lo = ${mid + 1}.`, snap(mid, { [mid]: "bad" })); lo = mid + 1; }
      } else {
        if (nums[mid] === target) { S.step(4, `Found ${target} at index <b>${mid}</b> after ${steps} comparison(s).`, snap(mid, { [mid]: "ok" })); return; }
        if (nums[mid] < target) { S.step(5, `${nums[mid]} < ${target}: everything left of mid is too small. lo = ${mid + 1}.`, snap(mid, { [mid]: "bad" })); lo = mid + 1; }
        else { S.step(6, `${nums[mid]} > ${target}: everything right of mid is too big. hi = ${mid - 1}.`, snap(mid, { [mid]: "bad" })); hi = mid - 1; }
      }
    }
    if (lower) S.step(6, `lo == hi = <b>${lo}</b>: first index with a[i] >= ${target}${lo === nums.length ? " (none, so n)" : ` (value ${nums[lo]})`}. Also the insert position.`, snap(null, lo < nums.length ? { [lo]: "ok" } : {}));
    else S.step(7, `lo > hi: the range is empty, ${target} is not in the array → <b>-1</b>.`, snap(null, {}));
  },
});
