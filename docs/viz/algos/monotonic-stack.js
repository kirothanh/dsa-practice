V.register({
  id: "monotonic-stack",
  title: "Monotonic stack: Daily Temperatures",
  topic: "04-stack",
  intro: `<p>Keep a stack of <b>indices still waiting for a warmer day</b>. Their temperatures are decreasing from bottom to top (a <i>monotonic decreasing stack</i>).
When a warmer day arrives it resolves every colder day on top of the stack. Each index is pushed and popped once, so this is O(n).
The same template answers "next greater element", "previous smaller element", and powers Largest Rectangle in Histogram.</p>`,
  inputs: [{ name: "t", label: "temperatures", type: "array", value: "73, 74, 75, 71, 69, 72, 76, 73", wide: true }],
  code: [
    "answer = [0]*n; stack = []     // indices",
    "for i in 0..n-1:",
    "  while stack and t[stack.top] < t[i]:",
    "    j = stack.pop()",
    "    answer[j] = i - j",
    "  stack.push(i)",
    "return answer",
  ],
  validate: ({ t }) => (t.length < 1 || t.length > 16 ? "Use 1 to 16 temperatures" : undefined),
  run({ t }, S) {
    const ans = Array(t.length).fill(0), st = [];
    const snap = (i, cls, acls, scls) => [
      { type: "bars", label: "temperatures", values: t, pointers: i == null ? {} : { i }, cls },
      { type: "row", panels: [
        { type: "stack", label: "stack (index:temp)", values: st.map((j) => `${j}:${t[j]}`), cls: scls || {} },
        { type: "array", label: "answer (days to wait)", values: ans, cls: acls || {} },
      ] },
    ];
    const waiting = () => Object.fromEntries(st.map((j) => [j, "win"]));
    S.step(1, "Nobody is waiting yet.", snap(null, {}));
    for (let i = 0; i < t.length; i++) {
      S.step(2, `Day ${i}: ${t[i]}°.`, snap(i, { ...waiting(), [i]: "cur" }));
      while (st.length && t[st[st.length - 1]] < t[i]) {
        const j = st[st.length - 1];
        S.step(3, `${t[i]}° is warmer than day ${j} (${t[j]}°) on top of the stack.`, snap(i, { ...waiting(), [j]: "ok", [i]: "cur" }, {}, { [st.length - 1]: "ok" }));
        st.pop();
        ans[j] = i - j;
        S.step([4, 5], `Pop day ${j}: it waited <b>${i - j}</b> day(s).`, snap(i, { ...waiting(), [i]: "cur" }, { [j]: "ok" }));
      }
      st.push(i);
      S.step(6, st.length > 1 ? `Push day ${i}. The stack stays decreasing (top is the coldest still waiting).` : `Push day ${i}.`, snap(i, { ...waiting(), [i]: "cur" }, {}, { [st.length - 1]: "cur" }));
    }
    S.step(7, `Days left on the stack never see a warmer day → 0. Answer: <b>[${ans.join(", ")}]</b>.`, snap(null, {}, Object.fromEntries(ans.map((_, k) => [k, "ok"]))));
  },
});
