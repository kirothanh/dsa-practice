V.register({
  id: "trapping-rain-water",
  title: "Trapping Rain Water with two pointers",
  topic: "02-two-pointers",
  intro: `<p>Water above bar <i>i</i> = <code>min(maxLeft, maxRight) - h[i]</code>. We don't need both maxima exactly:
if <code>h[l] &lt; h[r]</code>, the right side already has a wall at least as tall as <code>h[l]</code>, so the water at <code>l</code> is decided by <code>leftMax</code> alone.
Process the lower side and move inward: O(n) time, O(1) space.</p>`,
  inputs: [{ name: "h", label: "heights", type: "array", value: "0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1", wide: true }],
  presets: [{ label: "Valley", values: { h: "4, 2, 0, 3, 2, 5" } }],
  code: [
    "l = 0, r = n-1, leftMax = rightMax = 0, water = 0",
    "while l < r:",
    "  if h[l] < h[r]:",
    "    leftMax = max(leftMax, h[l])",
    "    water += leftMax - h[l]; l++",
    "  else:",
    "    rightMax = max(rightMax, h[r])",
    "    water += rightMax - h[r]; r--",
    "return water",
  ],
  validate: ({ h }) => (h.length < 1 || h.length > 18 ? "Use 1 to 18 bars" : undefined),
  run({ h }, S) {
    let l = 0, r = h.length - 1, lm = 0, rm = 0, water = 0;
    const w = Array(h.length).fill(0);
    const snap = (cls) => [
      { type: "bars", label: "elevation map (blue = trapped water)", values: h, water: w, pointers: { l, r }, cls },
      { type: "vars", values: { l, r, leftMax: lm, rightMax: rm, water } },
    ];
    S.step(1, "Two pointers at the ends, both maxima start at 0.", snap({ [l]: "cur", [r]: "cur" }));
    while (l < r) {
      if (h[l] < h[r]) {
        S.step(3, `h[l]=${h[l]} < h[r]=${h[r]}: the right side is guaranteed tall enough, so leftMax decides the water at l.`, snap({ [l]: "cur", [r]: "win" }));
        lm = Math.max(lm, h[l]);
        S.step(4, `leftMax = ${lm}.`, snap({ [l]: "cur" }));
        w[l] = lm - h[l]; water += w[l];
        S.step(5, `Water at ${l} = leftMax - h[l] = ${lm} - ${h[l]} = <b>${w[l]}</b>. Total ${water}. Move l right.`, snap({ [l]: "ok" }));
        l++;
      } else {
        S.step(6, `h[l]=${h[l]} >= h[r]=${h[r]}: the left side is tall enough, so rightMax decides the water at r.`, snap({ [r]: "cur", [l]: "win" }));
        rm = Math.max(rm, h[r]);
        S.step(7, `rightMax = ${rm}.`, snap({ [r]: "cur" }));
        w[r] = rm - h[r]; water += w[r];
        S.step(8, `Water at ${r} = ${rm} - ${h[r]} = <b>${w[r]}</b>. Total ${water}. Move r left.`, snap({ [r]: "ok" }));
        r--;
      }
    }
    S.step(9, `Total trapped water = <b>${water}</b>.`, snap({}));
  },
});
