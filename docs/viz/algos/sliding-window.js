V.register({
  id: "sliding-window",
  title: "Variable window: Longest Substring Without Repeating Characters",
  topic: "03-sliding-window",
  intro: `<p>Keep a window <code>s[l..r]</code> that is always <b>valid</b> (no repeated characters). Each step: <b>grow</b> on the right; while the new character makes it invalid,
<b>shrink</b> from the left. Every index enters and leaves the window at most once, so the total work is O(n) even with the inner <code>while</code>.</p>`,
  inputs: [{ name: "s", label: "s", type: "string", value: "abcabcbb", wide: true }],
  presets: [{ label: "pwwkew", values: { s: "pwwkew" } }, { label: "bbbbb", values: { s: "bbbbb" } }, { label: "dvdf", values: { s: "dvdf" } }],
  code: [
    "l = 0, best = 0, window = {}",
    "for r in 0..n-1:",
    "  while s[r] in window:",
    "    window.remove(s[l]); l++",
    "  window.add(s[r])",
    "  best = max(best, r - l + 1)",
    "return best",
  ],
  validate: ({ s }) => (s.length > 24 ? "Use at most 24 characters" : undefined),
  run({ s }, S) {
    const a = [...s];
    let l = 0, best = 0, bestAt = null;
    const win = new Set();
    const snap = (r, cls, setCls) => [
      { type: "array", label: "s", values: a, pointers: r == null ? { l } : { l, r }, range: r == null ? null : [l, r - 1 < l ? -1 : r - 1], cls },
      { type: "row", panels: [
        { type: "set", label: "window (set)", values: [...win], cls: setCls || {} },
        { type: "vars", values: { l, r: r == null ? "-" : r, "window size": win.size, best, "best substring": bestAt ? `"${s.slice(bestAt[0], bestAt[1] + 1)}"` : '""' } },
      ] },
    ];
    S.step(1, "Empty window.", snap(null, {}));
    for (let r = 0; r < a.length; r++) {
      S.step(2, `Try to extend the window with s[${r}] = '${a[r]}'.`, snap(r, { [r]: "cur" }));
      while (win.has(a[r])) {
        S.step(3, `'${a[r]}' is already in the window: invalid. Shrink from the left.`, snap(r, { [r]: "bad", [l]: "bad" }, { [a[r]]: "bad" }));
        win.delete(a[l]);
        l++;
        S.step(4, `Removed s[${l - 1}] = '${a[l - 1]}', l = ${l}.`, snap(r, { [r]: "cur" }));
      }
      win.add(a[r]);
      const len = r - l + 1;
      if (len > best) { best = len; bestAt = [l, r]; }
      S.step([5, 6], `Add '${a[r]}'. Window "${s.slice(l, r + 1)}" has length ${len}; best = ${best}.`,
        [{ type: "array", label: "s", values: a, pointers: { l, r }, range: [l, r], cls: { [r]: "ok" } },
          { type: "row", panels: [{ type: "set", label: "window (set)", values: [...win], cls: { [a[r]]: "ok" } }, { type: "vars", values: { l, r, "window size": win.size, best, "best substring": `"${s.slice(bestAt[0], bestAt[1] + 1)}"` } }] }]);
    }
    const cls = {};
    if (bestAt) for (let k = bestAt[0]; k <= bestAt[1]; k++) cls[k] = "ok";
    S.step(7, `Answer: <b>${best}</b>${bestAt ? ` ("${s.slice(bestAt[0], bestAt[1] + 1)}")` : ""}.`, [{ type: "array", label: "s", values: a, cls }, { type: "vars", values: { best } }]);
  },
});
