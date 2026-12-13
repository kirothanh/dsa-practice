V.register({
  id: "meeting-rooms",
  title: "Meeting Rooms II: sweep with a min-heap of end times",
  topic: "16-intervals",
  intro: `<p>Process meetings in order of <b>start time</b>. A min-heap holds the <b>end times</b> of rooms in use; its top is the room that frees up first.
If that room is free by the time the next meeting starts, reuse it (pop); then push the new meeting's end. The largest heap size ever reached = rooms needed.</p>`,
  inputs: [{ name: "iv", label: "meetings (JSON)", type: "json", value: "[[0,30],[5,10],[15,20],[10,25],[26,35],[31,40]]", wide: true }],
  code: [
    "sort meetings by start",
    "heap = []                       // end times of busy rooms",
    "for [s, e] in meetings:",
    "  if heap and heap.top <= s: heap.pop()   // reuse that room",
    "  heap.push(e)",
    "  rooms = max(rooms, heap.size)",
    "return rooms",
  ],
  validate: ({ iv }) => (!Array.isArray(iv) || iv.some((x) => !Array.isArray(x) || x.length !== 2 || x[0] >= x[1]) ? "Use [[start,end], ...] with start < end" : iv.length > 12 ? "At most 12 meetings" : undefined),
  run({ iv }, S) {
    const a = iv.map((x) => x.slice()).sort((x, y) => x[0] - y[0]);
    const min = Math.min(...a.map((x) => x[0])), max = Math.max(...a.map((x) => x[1]));
    const heap = [], roomOf = [], roomEnd = [];
    let rooms = 0;
    const snap = (k, marker, hcls) => [
      { type: "intervals", label: "meetings (label = room)", items: a.map(([s, e], j) => ({ s, e, label: roomOf[j] != null ? `R${roomOf[j]}` : `[${s},${e}]`, cls: j === k ? "cur" : roomOf[j] != null ? "ok" : "" })), min, max, marker },
      { type: "row", panels: [{ type: "queue", label: "min-heap of end times", values: heap.slice().sort((x, y) => x - y), cls: hcls || {} }, { type: "vars", values: { "rooms in use": heap.length, "max rooms": rooms } }] },
    ];
    S.step(1, "Sorted by start time.", snap(-1));
    a.forEach(([s, e], k) => {
      S.step(3, `Meeting [${s}, ${e}] starts at ${s}.`, snap(k, s));
      heap.sort((x, y) => x - y);
      let room;
      if (heap.length && heap[0] <= s) {
        const freed = heap.shift();
        room = roomEnd.findIndex((x) => x === freed);
        S.step(4, `The earliest-ending room frees at ${freed} ≤ ${s}: reuse room R${room}.`, snap(k, s));
      } else {
        room = roomEnd.length; roomEnd.push(null);
        S.step(4, heap.length ? `Every busy room is still in use at ${s} (earliest frees at ${heap[0]}): open room R${room}.` : `No rooms yet: open room R${room}.`, snap(k, s));
      }
      roomEnd[room] = e; roomOf[k] = room;
      heap.push(e);
      rooms = Math.max(rooms, heap.length);
      S.step([5, 6], `Push end time ${e}. Rooms in use: ${heap.length}, max so far ${rooms}.`, snap(k, s));
    });
    S.step(7, `Minimum rooms needed: <b>${rooms}</b>.`, snap(-1));
  },
});
