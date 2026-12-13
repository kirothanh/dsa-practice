V.register({
  id: "fast-slow",
  title: "Fast & slow pointers: middle and cycle detection",
  topic: "06-linked-list",
  intro: `<p><b>Floyd's tortoise and hare</b>: <code>slow</code> moves 1 step, <code>fast</code> moves 2.</p>
<ul><li>No cycle: <code>fast</code> falls off the end when <code>slow</code> is at the <b>middle</b>.</li>
<li>Cycle: once both are inside the loop, the gap shrinks by 1 each step, so they <b>must meet</b>.
Then reset one pointer to <code>head</code> and move both 1 step: they meet at the <b>cycle entrance</b> (Linked List Cycle II, Find the Duplicate Number).</li></ul>
<p><code>pos</code> = index the tail links back to (-1 = no cycle).</p>`,
  inputs: [{ name: "vals", label: "list values", type: "array", value: "3, 2, 0, -4, 7, 9", wide: true }, { name: "pos", label: "pos (cycle entry, -1 = none)", type: "number", value: "1" }],
  presets: [{ label: "No cycle (find middle)", values: { vals: "1, 2, 3, 4, 5, 6, 7", pos: "-1" } }],
  code: [
    "slow = fast = head",
    "while fast != null and fast.next != null:",
    "  slow = slow.next; fast = fast.next.next",
    "  if slow == fast: break          // cycle!",
    "if no meeting: return slow is the middle, no cycle",
    "p = head                          // phase 2",
    "while p != slow: p = p.next; slow = slow.next",
    "return p                          // cycle entrance",
  ],
  validate: ({ vals, pos }) => (vals.length < 1 || vals.length > 9 ? "Use 1 to 9 values" : pos < -1 || pos >= vals.length ? "pos must be -1 or a valid index" : undefined),
  run({ vals, pos }, S) {
    const n = vals.length;
    const nodes = vals.map((v, i) => ({ id: i, val: v }));
    const next = {};
    nodes.forEach((_, i) => (next[i] = i + 1 < n ? i + 1 : pos >= 0 ? pos : null));
    let slow = 0, fast = 0, p = null;
    const snap = (cls) => [
      { type: "llist", label: "list", nodes: nodes.map((x) => ({ ...x, cls: cls[x.id] })), next, pointers: p == null ? { slow, fast } : { slow, p } },
      { type: "vars", values: { slow: slow == null ? "null" : `node ${slow} (${vals[slow]})`, fast: fast == null ? "null" : `node ${fast} (${vals[fast]})`, ...(p != null ? { p: `node ${p}` } : {}) } },
    ];
    S.step(1, "Both start at head.", snap({ 0: "cur" }));
    let met = false;
    while (fast != null && next[fast] != null) {
      slow = next[slow];
      fast = next[next[fast]];
      const c = { [slow]: "cur" };
      if (fast != null) c[fast] = slow === fast ? "ok" : "path";
      S.step(3, `slow → node ${slow}, fast → ${fast == null ? "null" : "node " + fast}.`, snap(c));
      if (slow === fast) { met = true; S.step(4, `They meet at node ${slow}: <b>there is a cycle</b>.`, snap({ [slow]: "ok" })); break; }
    }
    if (!met) { fast = null; S.step(5, `fast reached the end: <b>no cycle</b>. slow is at the middle: node ${slow} (value ${vals[slow]}).`, snap({ [slow]: "ok" })); return; }
    p = 0;
    S.step(6, "Phase 2: put p at head. Distance head→entrance equals meeting point→entrance (mod the cycle length).", snap({ [p]: "path", [slow]: "cur" }));
    while (p !== slow) {
      p = next[p]; slow = next[slow];
      S.step(7, `p → node ${p}, slow → node ${slow}.`, snap({ [p]: "path", [slow]: p === slow ? "ok" : "cur" }));
    }
    S.step(8, `They meet at node ${p} (value ${vals[p]}): the <b>cycle entrance</b>.`, snap({ [p]: "ok" }));
  },
});
