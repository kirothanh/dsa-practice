V.register({
  id: "valid-parentheses",
  title: "Matching brackets with a stack",
  topic: "04-stack",
  intro: `<p>The most recently opened bracket must be the first one closed: that's <b>Last-In-First-Out</b>, a stack.
Push every opening bracket; on a closing bracket the top of the stack must be its partner. At the end the stack must be empty.</p>`,
  inputs: [{ name: "s", label: "s", type: "string", value: "{[()()]}(", wide: true }],
  presets: [{ label: "valid", values: { s: "([]{})" } }, { label: "wrong order", values: { s: "([)]" } }, { label: "extra close", values: { s: "())" } }],
  code: [
    "pairs = { ')':'(', ']':'[', '}':'{' }",
    "stack = []",
    "for c in s:",
    "  if c is an opening bracket: stack.push(c)",
    "  else:",
    "    if stack empty or stack.top != pairs[c]: return false",
    "    stack.pop()",
    "return stack is empty",
  ],
  validate: ({ s }) => (s.length > 24 ? "Use at most 24 characters" : /[^()[\]{}]/.test(s) ? "Only brackets ()[]{} please" : undefined),
  run({ s }, S) {
    const a = [...s], st = [];
    const pairs = { ")": "(", "]": "[", "}": "{" };
    const snap = (i, cls, scls) => [{ type: "row", panels: [
      { type: "array", label: "s", values: a, pointers: i == null ? {} : { i }, cls },
      { type: "stack", label: "stack", values: st, cls: scls || {} },
    ] }];
    S.step(2, "Empty stack.", snap(null, {}));
    for (let i = 0; i < a.length; i++) {
      const c = a[i];
      if ("([{".includes(c)) {
        st.push(c);
        S.step(4, `'${c}' opens a bracket: push it. It must be closed before anything opened earlier.`, snap(i, { [i]: "cur" }, { [st.length - 1]: "cur" }));
      } else {
        if (!st.length || st[st.length - 1] !== pairs[c]) {
          S.step(6, st.length ? `'${c}' needs '${pairs[c]}' on top, but the top is '${st[st.length - 1]}'. <b>Invalid.</b>` : `'${c}' has nothing to close: the stack is empty. <b>Invalid.</b>`,
            snap(i, { [i]: "bad" }, st.length ? { [st.length - 1]: "bad" } : {}));
          return;
        }
        S.step(6, `'${c}' matches the top '${st[st.length - 1]}'.`, snap(i, { [i]: "ok" }, { [st.length - 1]: "ok" }));
        st.pop();
        S.step(7, "Pop the matched pair.", snap(i, { [i]: "ok" }));
      }
    }
    S.step(8, st.length ? `Finished, but ${st.length} bracket(s) were never closed. <b>Invalid.</b>` : "Finished with an empty stack. <b>Valid!</b>", snap(null, {}, Object.fromEntries(st.map((_, k) => [k, "bad"]))));
  },
});
