V.register({
  id: "jump-game",
  title: "Jump Game: farthest reach",
  topic: "15-greedy",
  intro: `<p>You don't need to try every jump. Track the <b>farthest index reachable</b> so far: every index up to <code>far</code> is reachable.</p>
<ul><li><code>can</code> (Jump Game I): if you ever stand on an index beyond <code>far</code>, you're stuck.</li>
<li><code>min</code> (Jump Game II): an implicit BFS. All indices reachable with <i>k</i> jumps form a window; when you reach the window's end, you must jump again, and the next window ends at the farthest reach seen.</li></ul>`,
  inputs: [{ name: "nums", label: "nums (max jump lengths)", type: "array", value: "2, 3, 1, 1, 4", wide: true }, { name: "mode", label: "mode (can | min)", type: "string", value: "can" }],
  presets: [{ label: "Stuck", values: { nums: "3, 2, 1, 0, 4", mode: "can" } }, { label: "Min jumps", values: { nums: "2, 3, 1, 1, 4", mode: "min" } }],
  code: (inp) => inp.mode.trim() === "min" ? [
    "jumps = 0; end = 0; far = 0",
    "for i in 0..n-2:",
    "  far = max(far, i + nums[i])",
    "  if i == end:            // must jump to go further",
    "    jumps++; end = far",
    "return jumps",
  ] : [
    "far = 0",
    "for i in 0..n-1:",
    "  if i > far: return false   // unreachable",
    "  far = max(far, i + nums[i])",
    "return true",
  ],
  validate: ({ nums, mode }) => (!["can", "min"].includes(mode.trim()) ? "mode must be can or min" : nums.length < 1 || nums.length > 16 || nums.some((x) => x < 0) ? "Use 1 to 16 non-negative numbers" : undefined),
  run({ nums, mode }, S) {
    const n = nums.length;
    let far = 0;
    if (mode.trim() === "min") {
      let jumps = 0, end = 0, winStart = 0;
      const snap = (i, cls) => [{ type: "array", label: "nums", values: nums, pointers: { i, end, far: Math.min(far, n - 1) }, range: [winStart, end], cls }, { type: "vars", values: { jumps, end, far } }];
      S.step(1, "Window of indices reachable with 0 jumps = [0..0].", snap(0, {}));
      for (let i = 0; i < n - 1; i++) {
        far = Math.max(far, i + nums[i]);
        S.step(3, `From ${i} you can reach up to ${i + nums[i]}. far = ${far}.`, snap(i, { [i]: "cur" }));
        if (i === end) {
          jumps++; winStart = end + 1; end = far;
          S.step(5, `Reached the end of the current window: jump #${jumps}. New window [${winStart}..${Math.min(end, n - 1)}].`, snap(i, { [i]: "ok" }));
          if (end >= n - 1) break;
        }
      }
      S.step(6, `Minimum jumps = <b>${jumps}</b>.`, snap(n - 1, { [n - 1]: "ok" }));
      return;
    }
    const snap = (i, cls) => [{ type: "array", label: "nums", values: nums, pointers: { i, far: Math.min(far, n - 1) }, range: [0, Math.min(far, n - 1)], cls }, { type: "vars", values: { i, far, "i + nums[i]": i < n ? i + nums[i] : "-" } }];
    S.step(1, "Index 0 is reachable.", snap(0, {}));
    for (let i = 0; i < n; i++) {
      if (i > far) { S.step(3, `Index ${i} > far (${far}): we can never get here. <b>false</b>.`, snap(i, { [i]: "bad" })); return; }
      far = Math.max(far, i + nums[i]);
      S.step(4, `From ${i}: reach up to ${i + nums[i]}. far = ${far}.`, snap(i, { [i]: "cur" }));
      if (far >= n - 1) { S.step(5, `far ≥ last index: <b>true</b>.`, snap(i, { [n - 1]: "ok" })); return; }
    }
    S.step(5, "<b>true</b>.", snap(n - 1, {}));
  },
});
