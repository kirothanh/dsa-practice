V.register({
  id: "reverse-list",
  title: "Reverse a linked list (prev / curr / next)",
  topic: "06-linked-list",
  intro: `<p>Walk the list once, flipping each <code>next</code> pointer to point backwards. You need <b>three pointers</b>:
<code>prev</code> (already reversed part), <code>curr</code> (node being flipped) and <code>nxt</code> (saved before flipping, otherwise you lose the rest of the list).
O(n) time, O(1) space.</p>`,
  inputs: [{ name: "vals", label: "list values", type: "array", value: "1, 2, 3, 4, 5", wide: true }],
  code: [
    "prev = null, curr = head",
    "while curr != null:",
    "  nxt = curr.next        // save the rest",
    "  curr.next = prev       // flip the pointer",
    "  prev = curr            // advance prev",
    "  curr = nxt             // advance curr",
    "return prev              // new head",
  ],
  validate: ({ vals }) => (vals.length < 1 || vals.length > 9 ? "Use 1 to 9 values" : undefined),
  run({ vals }, S) {
    const nodes = vals.map((v, i) => ({ id: i, val: v }));
    const next = {};
    nodes.forEach((n, i) => (next[i] = i + 1 < nodes.length ? i + 1 : null));
    let prev = null, curr = 0, nxt = null;
    const snap = (cls) => [
      { type: "llist", label: "list", nodes: nodes.map((n) => ({ ...n, cls: cls[n.id] })), next, pointers: { prev, curr, nxt } },
      { type: "vars", values: { prev: prev == null ? "null" : nodes[prev].val, curr: curr == null ? "null" : nodes[curr].val, nxt: nxt == null ? "null" : nodes[nxt].val } },
    ];
    const done = () => { const c = {}; let p = prev; while (p != null) { c[p] = "ok"; p = next[p]; } return c; };
    S.step(1, "prev = null, curr = head.", snap({ 0: "cur" }));
    while (curr != null) {
      nxt = next[curr];
      S.step(3, `Save nxt = ${nxt == null ? "null" : nodes[nxt].val} before we break the link.`, snap({ ...done(), [curr]: "cur" }));
      next[curr] = prev;
      S.step(4, `Flip: ${nodes[curr].val}.next now points to ${prev == null ? "null" : nodes[prev].val}.`, snap({ ...done(), [curr]: "path" }));
      prev = curr;
      S.step(5, `prev moves to ${nodes[prev].val}. The reversed part (green) grows by one.`, snap(done()));
      curr = nxt;
      S.step(6, `curr moves to ${curr == null ? "null" : nodes[curr].val}.`, snap({ ...done(), ...(curr != null ? { [curr]: "cur" } : {}) }));
    }
    nxt = null;
    S.step(7, `curr is null: done. New head = <b>${nodes[prev].val}</b>. Read the arrows from ${nodes[prev].val}: ${(() => { const o = []; let p = prev; while (p != null) { o.push(nodes[p].val); p = next[p]; } return o.join(" → "); })()}.`, snap(done()));
  },
});
