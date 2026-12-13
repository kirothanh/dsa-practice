V.register({
  id: "heap",
  title: "Min-heap push / pop (sift up / sift down)",
  topic: "09-heap",
  intro: `<p>A heap is a <b>complete binary tree stored in an array</b>: children of index <code>i</code> are <code>2i+1</code> and <code>2i+2</code>, parent is <code>(i-1)/2</code>.
The <b>heap property</b> (parent ≤ children) keeps the minimum at index 0.</p>
<ul><li><b>push</b>: append at the end, then <i>sift up</i> while smaller than the parent: O(log n).</li>
<li><b>pop</b>: move the last element to the root, then <i>sift down</i>, swapping with the smaller child: O(log n).</li></ul>`,
  inputs: [{ name: "push", label: "push in order", type: "array", value: "5, 3, 8, 1, 9, 2, 7", wide: true }, { name: "pops", label: "then pop k times", type: "number", value: "3" }],
  code: [
    "push(x):",
    "  heap.append(x); i = last",
    "  while i > 0 and heap[parent(i)] > heap[i]:",
    "    swap(i, parent(i)); i = parent(i)",
    "pop():",
    "  top = heap[0]; heap[0] = heap.removeLast()",
    "  i = 0; while a child is smaller:",
    "    c = smaller child; swap(i, c); i = c",
    "  return top",
  ],
  validate: ({ push, pops }) => (push.length > 15 ? "Push at most 15 values" : pops < 0 || pops > push.length ? "pops must be between 0 and the number of pushes" : undefined),
  run({ push, pops }, S) {
    const a = [], out = [];
    const view = (i, cls) => (i < a.length ? { label: a[i], cls: cls[i], note: null, children: [view(2 * i + 1, cls), view(2 * i + 2, cls)] } : null);
    const snap = (cls, v) => [{ type: "row", panels: [{ type: "tree", label: "as a tree", root: view(0, cls || {}), binary: true }, { type: "vars", values: v || {} }] },
      { type: "array", label: "as an array (what is actually stored)", values: a, cls: cls || {} }, { type: "array", label: "popped", values: out, small: true }];
    S.step(1, "Empty heap.", snap());
    for (const x of push) {
      a.push(x); let i = a.length - 1;
      S.step(2, `push(${x}): append at index ${i}.`, snap({ [i]: "cur" }, { x }));
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (a[p] <= a[i]) { S.step(3, `Parent ${a[p]} ≤ ${a[i]}: heap property holds, stop.`, snap({ [i]: "ok", [p]: "ok" }, { x, i, parent: p })); break; }
        S.step(3, `Parent ${a[p]} > ${a[i]}: violation.`, snap({ [i]: "bad", [p]: "bad" }, { x, i, parent: p }));
        [a[p], a[i]] = [a[i], a[p]]; i = p;
        S.step(4, `Swap them; ${x} moves up to index ${i}.`, snap({ [i]: "cur" }, { x, i }));
      }
      if (i === 0) S.step(3, `${a[0]} reached the root: it is the new minimum.`, snap({ 0: "ok" }, { x }));
    }
    for (let k = 0; k < pops; k++) {
      const top = a[0];
      S.step(6, `pop(): the minimum ${top} is at the root.`, snap({ 0: "ok" }, { top }));
      const last = a.pop(); out.push(top);
      if (!a.length) { S.step(9, `Heap is now empty. Returned ${top}.`, snap({}, { top })); continue; }
      a[0] = last;
      S.step(6, `Move the last element ${last} to the root.`, snap({ 0: "cur" }, { top }));
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = 2 * i + 2;
        let c = i;
        if (l < a.length && a[l] < a[c]) c = l;
        if (r < a.length && a[r] < a[c]) c = r;
        if (c === i) { S.step(7, `No child is smaller than ${a[i]}: heap property restored.`, snap({ [i]: "ok" }, { top, i })); break; }
        S.step(8, `Smaller child is ${a[c]} (index ${c}) < ${a[i]}: swap.`, snap({ [i]: "bad", [c]: "bad" }, { top, i, child: c }));
        [a[i], a[c]] = [a[c], a[i]]; i = c;
        S.step(8, `${a[i]} moved down to index ${i}.`, snap({ [i]: "cur" }, { top, i }));
      }
      S.step(9, `Returned ${top}. Popped so far: [${out.join(", ")}], always increasing.`, snap({}, { top }));
    }
    S.step(9, `Final heap array: [${a.join(", ")}].`, snap());
  },
});
