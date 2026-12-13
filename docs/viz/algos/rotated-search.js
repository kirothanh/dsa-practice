V.register({
  id: "rotated-search",
  title: "Search in a rotated sorted array",
  topic: "05-binary-search",
  intro: `<p>A rotated sorted array is two sorted runs. Around any <code>mid</code>, <b>at least one half is sorted</b>
(check <code>a[lo] &lt;= a[mid]</code>). If the target lies inside the sorted half's value range, search there; otherwise search the other half. Still O(log n).</p>`,
  inputs: [
    { name: "nums", label: "rotated nums (distinct)", type: "array", value: "15, 18, 22, 30, 2, 4, 7, 9, 12", wide: true },
    { name: "target", label: "target", type: "number", value: "4" },
  ],
  presets: [{ label: "Target in left run", values: { target: "22" } }, { label: "Missing", values: { target: "10" } }],
  code: [
    "lo = 0, hi = n - 1",
    "while lo <= hi:",
    "  mid = (lo + hi) / 2",
    "  if a[mid] == target: return mid",
    "  if a[lo] <= a[mid]:                 // left half sorted",
    "    if a[lo] <= target < a[mid]: hi = mid - 1",
    "    else: lo = mid + 1",
    "  else:                               // right half sorted",
    "    if a[mid] < target <= a[hi]: lo = mid + 1",
    "    else: hi = mid - 1",
    "return -1",
  ],
  validate: ({ nums }) => (nums.length < 1 || nums.length > 18 ? "Use 1 to 18 numbers" : new Set(nums).size !== nums.length ? "Values must be distinct" : undefined),
  run({ nums, target }, S) {
    let lo = 0, hi = nums.length - 1;
    const snap = (mid, cls) => {
      const c = {};
      nums.forEach((_, i) => { if (i < lo || i > hi) c[i] = "dim"; });
      const ptr = { lo, hi };
      if (mid != null) ptr.mid = mid;
      return [{ type: "bars", label: "values (note the drop = rotation point)", values: nums.map((x) => x - Math.min(...nums) + 1), pointers: ptr, cls: { ...c, ...cls } },
        { type: "array", label: "nums", values: nums, pointers: ptr, cls: { ...c, ...cls }, small: true },
        { type: "vars", values: { lo, hi, mid: mid == null ? "-" : mid, target } }];
    };
    S.step(1, "Full range.", snap(null, {}));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      S.step(3, `mid = ${mid}, a[mid] = ${nums[mid]}.`, snap(mid, { [mid]: "cur" }));
      if (nums[mid] === target) { S.step(4, `Found ${target} at index <b>${mid}</b>.`, snap(mid, { [mid]: "ok" })); return; }
      const half = (a, b) => Object.fromEntries(Array.from({ length: b - a + 1 }, (_, k) => [a + k, "win"]));
      if (nums[lo] <= nums[mid]) {
        S.step(5, `a[lo]=${nums[lo]} <= a[mid]=${nums[mid]}: the LEFT half [${lo}..${mid}] is sorted.`, snap(mid, { ...half(lo, mid), [mid]: "cur" }));
        if (nums[lo] <= target && target < nums[mid]) { S.step(6, `${target} is within [${nums[lo]}, ${nums[mid]}): go left.`, snap(mid, half(lo, mid - 1))); hi = mid - 1; }
        else { S.step(7, `${target} is not within [${nums[lo]}, ${nums[mid]}): it must be on the right.`, snap(mid, { [mid]: "bad" })); lo = mid + 1; }
      } else {
        S.step(8, `a[lo]=${nums[lo]} > a[mid]=${nums[mid]}: the rotation point is on the left, so the RIGHT half [${mid}..${hi}] is sorted.`, snap(mid, { ...half(mid, hi), [mid]: "cur" }));
        if (nums[mid] < target && target <= nums[hi]) { S.step(9, `${target} is within (${nums[mid]}, ${nums[hi]}]: go right.`, snap(mid, half(mid + 1, hi))); lo = mid + 1; }
        else { S.step(10, `${target} is not within (${nums[mid]}, ${nums[hi]}]: it must be on the left.`, snap(mid, { [mid]: "bad" })); hi = mid - 1; }
      }
    }
    S.step(11, `Range empty: ${target} not found → <b>-1</b>.`, snap(null, {}));
  },
});
