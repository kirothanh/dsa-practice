V.register({
  id: "min-window",
  title: "Shrinking window: Minimum Window Substring",
  topic: "03-sliding-window",
  intro: `<p>Pattern: <b>expand until valid, then shrink while still valid</b>. <code>need</code> counts the characters of <code>t</code>;
<code>have</code> counts how many distinct characters currently meet their required count. When <code>have == required</code> the window covers <code>t</code>:
record it, then drop characters from the left to look for a shorter one.</p>`,
  inputs: [{ name: "s", label: "s", type: "string", value: "ADOBECODEBANC", wide: true }, { name: "t", label: "t", type: "string", value: "ABC" }],
  presets: [{ label: "aa / aa", values: { s: "aa", t: "aa" } }, { label: "no answer", values: { s: "a", t: "b" } }],
  code: [
    "need = count(t); required = len(need); have = 0; l = 0",
    "for r in 0..n-1:",
    "  window[s[r]]++",
    "  if s[r] in need and window[s[r]] == need[s[r]]: have++",
    "  while have == required:",
    "    record window if shorter",
    "    window[s[l]]--",
    "    if s[l] in need and window[s[l]] < need[s[l]]: have--",
    "    l++",
    "return best window",
  ],
  validate: ({ s, t }) => (s.length > 24 ? "Use at most 24 characters in s" : !t.length ? "t must not be empty" : undefined),
  run({ s, t }, S) {
    const a = [...s];
    const need = new Map();
    for (const c of t) need.set(c, (need.get(c) || 0) + 1);
    const win = new Map();
    const required = need.size;
    let have = 0, l = 0, best = null;
    const snap = (r, cls, kcls) => [
      { type: "array", label: "s", values: a, pointers: r == null ? { l } : { l, r }, range: r == null ? null : [l, r], cls },
      { type: "row", panels: [
        { type: "map", label: "need vs window", head: ["char", "window / need"], entries: [...need.keys()].map((c) => [c, `${win.get(c) || 0} / ${need.get(c)}`]), cls: kcls || {} },
        { type: "vars", values: { l, r: r == null ? "-" : r, have, required, best: best ? `"${s.slice(best[0], best[1] + 1)}"` : "none" } },
      ] },
    ];
    S.step(1, `Need ${[...need].map(([c, k]) => `${k}×'${c}'`).join(", ")}: required = ${required} distinct characters.`, snap(null, {}));
    for (let r = 0; r < a.length; r++) {
      const c = a[r];
      win.set(c, (win.get(c) || 0) + 1);
      S.step(3, `Expand: add s[${r}]='${c}'.`, snap(r, { [r]: "cur" }, need.has(c) ? { [c]: "cur" } : {}));
      if (need.has(c) && win.get(c) === need.get(c)) {
        have++;
        S.step(4, `'${c}' now meets its requirement → have = ${have}/${required}.`, snap(r, { [r]: "ok" }, { [c]: "ok" }));
      }
      while (have === required) {
        if (!best || r - l < best[1] - best[0]) best = [l, r];
        S.step([5, 6], `Window "${s.slice(l, r + 1)}" is valid (length ${r - l + 1}). Best so far: "${s.slice(best[0], best[1] + 1)}". Try shrinking.`, snap(r, { [l]: "win" }));
        const d = a[l];
        win.set(d, win.get(d) - 1);
        if (need.has(d) && win.get(d) < need.get(d)) {
          have--;
          S.step([7, 8], `Removing '${d}' breaks the requirement → have = ${have}. Window becomes invalid.`, snap(r, { [l]: "bad" }, { [d]: "bad" }));
        } else {
          S.step(7, `Removing '${d}' keeps the window valid.`, snap(r, { [l]: "dim" }));
        }
        l++;
        S.step(9, `l = ${l}.`, snap(r, {}));
      }
    }
    const cls = {};
    if (best) for (let k = best[0]; k <= best[1]; k++) cls[k] = "ok";
    S.step(10, best ? `Minimum window: <b>"${s.slice(best[0], best[1] + 1)}"</b>.` : `No window of s contains all of t → <b>""</b>.`, [{ type: "array", label: "s", values: a, cls }]);
  },
});
