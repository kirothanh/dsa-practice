V.register({
  id: "two-pointers",
  title: "Opposite-end two pointers",
  topic: "02-two-pointers",
  intro: `<p>Start one pointer at each end and move them toward each other. Each move <b>safely discards</b> a whole set of candidates, so the scan is O(n).</p>
<ul><li><b>Two Sum II</b> (sorted): sum too small → only <code>l++</code> can increase it; too big → only <code>r--</code> can decrease it.</li>
<li><b>Container With Most Water</b>: the area is limited by the shorter wall; moving the taller wall can never help, so move the shorter one.</li></ul>
<p>Switch <code>mode</code> between <code>twosum</code> and <code>container</code>.</p>`,
  inputs: [
    { name: "mode", label: "mode (twosum | container)", type: "string", value: "twosum" },
    { name: "nums", label: "numbers / heights", type: "array", value: "1, 3, 4, 6, 8, 11, 15", wide: true },
    { name: "target", label: "target (twosum)", type: "number", value: "14" },
  ],
  presets: [{ label: "Container example", values: { mode: "container", nums: "1, 8, 6, 2, 5, 4, 8, 3, 7" } }, { label: "Two Sum II", values: { mode: "twosum", nums: "1, 3, 4, 6, 8, 11, 15", target: "14" } }],
  code: (inp) => inp.mode === "container" ? [
    "l = 0, r = n-1, best = 0",
    "while l < r:",
    "  area = (r - l) * min(h[l], h[r])",
    "  best = max(best, area)",
    "  if h[l] < h[r]: l++     // shorter wall moves",
    "  else: r--",
    "return best",
  ] : [
    "l = 0, r = n-1",
    "while l < r:",
    "  sum = a[l] + a[r]",
    "  if sum == target: return [l, r]",
    "  if sum < target: l++   // need bigger",
    "  else: r--              // need smaller",
    "return not found",
  ],
  validate: ({ mode, nums }) => {
    if (!["twosum", "container"].includes(mode.trim())) return "mode must be twosum or container";
    if (nums.length < 2 || nums.length > 14) return "Use 2 to 14 numbers";
    if (mode.trim() === "twosum" && nums.some((x, i) => i && x < nums[i - 1])) return "Two Sum II needs a sorted array";
  },
  run({ mode, nums, target }, S) {
    let l = 0, r = nums.length - 1;
    if (mode.trim() === "container") {
      let best = 0, bestLR = null;
      const snap = (cls, area) => [
        { type: "bars", label: "heights", values: nums, pointers: { l, r }, cls, area: area ? { l, r, h: Math.min(nums[l], nums[r]) } : null },
        { type: "vars", values: { l, r, width: r - l, "min height": Math.min(nums[l], nums[r]), area: (r - l) * Math.min(nums[l], nums[r]), best, "best at": bestLR ? `[${bestLR}]` : "-" } },
      ];
      S.step(1, "Pointers at both ends: the widest possible container.", snap({ [l]: "cur", [r]: "cur" }, true));
      while (l < r) {
        const area = (r - l) * Math.min(nums[l], nums[r]);
        S.step(3, `Area = width ${r - l} × min(${nums[l]}, ${nums[r]}) = <b>${area}</b>.`, snap({ [l]: "cur", [r]: "cur" }, true));
        if (area > best) { best = area; bestLR = [l, r]; }
        S.step(4, `best = ${best}.`, snap({ [l]: "cur", [r]: "cur" }, true));
        if (nums[l] < nums[r]) {
          S.step(5, `h[l]=${nums[l]} is the shorter wall. Any container using it with a smaller width is worse, so discard it: l++.`, snap({ [l]: "bad", [r]: "cur" }, true));
          l++;
        } else {
          S.step(6, `h[r]=${nums[r]} is the shorter (or equal) wall, so discard it: r--.`, snap({ [l]: "cur", [r]: "bad" }, true));
          r--;
        }
      }
      S.step(7, `Pointers met. Maximum water = <b>${best}</b> between indices ${bestLR}.`, [{ type: "bars", label: "heights", values: nums, cls: { [bestLR[0]]: "ok", [bestLR[1]]: "ok" }, area: { l: bestLR[0], r: bestLR[1], h: Math.min(nums[bestLR[0]], nums[bestLR[1]]) } }, { type: "vars", values: { best } }]);
      return;
    }
    const dead = {};
    const snap = (cls, sum) => [
      { type: "array", label: "sorted array", values: nums, pointers: { l, r }, cls: { ...dead, ...cls } },
      { type: "vars", values: { l, r, "a[l]": nums[l], "a[r]": nums[r], sum: sum == null ? "-" : sum, target } },
    ];
    S.step(1, "Smallest element on the left, largest on the right.", snap({ [l]: "cur", [r]: "cur" }));
    while (l < r) {
      const sum = nums[l] + nums[r];
      S.step(3, `${nums[l]} + ${nums[r]} = <b>${sum}</b> (target ${target}).`, snap({ [l]: "cur", [r]: "cur" }, sum));
      if (sum === target) { S.step(4, `Found it: indices <b>[${l}, ${r}]</b> (LeetCode wants 1-based: [${l + 1}, ${r + 1}]).`, snap({ [l]: "ok", [r]: "ok" }, sum)); return; }
      if (sum < target) {
        S.step(5, `Too small. a[l] paired with the LARGEST remaining value is still too small, so a[l] can't be in any answer: discard it.`, snap({ [l]: "bad", [r]: "cur" }, sum));
        dead[l] = "dim"; l++;
      } else {
        S.step(6, `Too big. a[r] paired with the SMALLEST remaining value is still too big: discard a[r].`, snap({ [l]: "cur", [r]: "bad" }, sum));
        dead[r] = "dim"; r--;
      }
    }
    S.step(7, "Pointers crossed: no pair adds up to the target.", snap({}));
  },
});
