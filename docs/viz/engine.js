/* Step-by-step algorithm visualizer engine.
 *
 * An algorithm file (docs/viz/algos/<id>.js) calls V.register({...}):
 *   id, title, topic (topic folder id), intro (HTML),
 *   inputs:  [{name, label, type: 'array'|'numbers'|'number'|'string'|'json'|'strings', value, wide}]
 *   presets: [{label, values: {name: text}}]          (optional)
 *   code:    ['pseudo-code line', ...] or (input) => [...] (lines are referenced by 1-based number)
 *   validate(input) -> error string | undefined        (optional)
 *   run(input, S):  call S.step(line, message, panels) for every frame you want to show.
 *
 * Panels are plain objects; see the render* functions below for the fields each type accepts.
 */
(function () {
  "use strict";
  const V = (window.V = window.V || {});
  const NS = "http://www.w3.org/2000/svg";

  // ------------------------------------------------------------------ tiny DOM helpers
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    return el;
  }
  function s(tag, attrs, ...kids) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) if (v != null && v !== false) el.setAttribute(k, v);
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    return el;
  }
  const fmt = (v) => {
    if (v === Infinity) return "∞";
    if (v === -Infinity) return "-∞";
    if (v === null || v === undefined) return "null";
    if (typeof v === "number" && !Number.isInteger(v)) return String(Math.round(v * 100) / 100);
    if (Array.isArray(v)) return "[" + v.map(fmt).join(",") + "]";
    if (typeof v === "object") return JSON.stringify(v);
    return String(v);
  };
  V.fmt = fmt;
  V.h = h;

  function label(p, el) {
    return h("div", { class: "panel" }, p.label ? h("div", { class: "plabel" }, p.label) : null, el);
  }

  // ------------------------------------------------------------------ renderers
  const R = {};

  // {type:'array', label, values, pointers:{name: idx}, cls:{idx: 'cur'|'ok'|...}, range:[l, r], small, hideIndex}
  R.array = (p) => {
    const vals = p.values || [];
    const cls = p.cls || {};
    const inRange = (i) => p.range && i >= p.range[0] && i <= p.range[1];
    const cells = h("div", { class: "cells" }, vals.map((v, i) =>
      h("div", { class: "cell " + (cls[i] || (inRange(i) ? "win" : "")) + (v === "" || v == null ? " empty" : "") }, v === "" || v == null ? "·" : fmt(v))));
    const idx = p.hideIndex ? null : h("div", { class: "idx" }, vals.map((_, i) => h("span", {}, (p.indexBase || 0) + i)));
    const byIdx = {};
    for (const [name, i] of Object.entries(p.pointers || {})) if (i != null && i >= 0 && i <= vals.length) (byIdx[i] = byIdx[i] || []).push(name);
    const maxI = Math.max(vals.length, ...Object.keys(byIdx).map(Number).map((x) => x + 1));
    const ptrs = Object.keys(byIdx).length ? h("div", { class: "ptrs" }, Array.from({ length: maxI }, (_, i) => h("span", {}, byIdx[i] ? "▲\n" + byIdx[i].join("\n") : ""))) : null;
    return label(p, h("div", { class: "arr" + (p.small ? " small" : "") }, idx, cells, ptrs));
  };

  // {type:'map', label, entries:[[k, v], ...], cls:{key: cls}, empty:'text'}
  R.map = (p) => {
    const entries = p.entries || [];
    const cls = p.cls || {};
    const rows = entries.length
      ? entries.map(([k, v]) => h("tr", {}, h("td", { class: cls[String(k)] || "" }, fmt(k)), h("td", { class: cls[String(k)] || "" }, fmt(v))))
      : [h("tr", {}, h("td", { class: "empty", colspan: 2 }, p.empty || "empty"))];
    return label(p, h("table", { class: "kv" }, p.head ? h("tr", {}, h("th", {}, p.head[0]), h("th", {}, p.head[1])) : null, rows));
  };

  // {type:'set', label, values, cls:{value: cls}}
  R.set = (p) => {
    const cls = p.cls || {};
    const vals = p.values || [];
    return label(p, h("div", { class: "chips" }, vals.length ? vals.map((v) => h("span", { class: "chip " + (cls[String(v)] || "") }, fmt(v))) : h("span", { class: "muted" }, "{ }")));
  };

  // {type:'stack', label, values (bottom..top), cls:{idx: cls}, note}
  R.stack = (p) => {
    const cls = p.cls || {};
    const vals = p.values || [];
    return label(p, h("div", { class: "stack-wrap" }, h("div", { class: "note" }, "top"),
      h("div", { class: "stack" }, vals.map((v, i) => h("span", { class: "chip " + (cls[i] || "") }, fmt(v)))), p.note ? h("div", { class: "note" }, p.note) : null));
  };

  // {type:'queue', label, values (front..back), cls:{idx: cls}}
  R.queue = (p) => {
    const cls = p.cls || {};
    const vals = p.values || [];
    return label(p, h("div", { style: "display:flex;align-items:center;gap:6px" }, h("span", { class: "muted", style: "font-size:.75rem" }, "front →"),
      h("div", { class: "queue" }, vals.map((v, i) => h("span", { class: "chip " + (cls[i] || "") }, fmt(v)))), h("span", { class: "muted", style: "font-size:.75rem" }, "← back")));
  };

  // {type:'vars', label, values:{name: value}}   changed values are highlighted automatically
  R.vars = (p, prev) => {
    const old = (prev && prev.values) || {};
    return label(p, h("div", { class: "vars" }, Object.entries(p.values || {}).map(([k, v]) =>
      h("span", { class: "chip" + (prev && fmt(old[k]) !== fmt(v) ? " changed" : "") }, h("b", {}, k + " = "), fmt(v)))));
  };

  // {type:'grid', label, rows:[[...]], cls:{'r,c': cls}, rowLabels, colLabels, cellText(v)}
  R.grid = (p) => {
    const cls = p.cls || {};
    const rows = p.rows || [];
    const thead = p.colLabels ? h("tr", {}, p.rowLabels ? h("th", {}) : null, p.colLabels.map((c) => h("th", {}, fmt(c)))) : null;
    const body = rows.map((row, r) => h("tr", {}, p.rowLabels ? h("th", {}, fmt(p.rowLabels[r])) : null,
      row.map((v, c) => h("td", { class: cls[r + "," + c] || "" }, v === "" || v == null ? "" : (p.raw ? String(v) : fmt(v))))));
    return label(p, h("table", { class: "gridtbl" }, thead, body));
  };

  // {type:'bars', label, values, cls:{i: cls}, pointers:{name: i}, water:[...], area:{l, r, h}}
  R.bars = (p) => {
    const vals = p.values || [];
    const W = 40, maxH = Math.max(1, ...vals, ...(p.water || []).map((w, i) => w + vals[i])), unit = 160 / maxH;
    const height = maxH * unit;
    const svg = s("svg", { class: "viz-svg", width: vals.length * W + 10, height: height + 52, viewBox: `0 -6 ${vals.length * W + 10} ${height + 58}` });
    if (p.area) {
      const { l, r, h: ah } = p.area;
      svg.append(s("rect", { class: "area", x: l * W + W / 2, y: height - ah * unit, width: (r - l) * W, height: ah * unit }));
    }
    vals.forEach((v, i) => {
      const x = i * W + 4;
      if (p.water && p.water[i] > 0) svg.append(s("rect", { class: "water", x, y: height - (v + p.water[i]) * unit, width: W - 8, height: p.water[i] * unit }));
      svg.append(s("rect", { class: "bar " + ((p.cls || {})[i] || ""), x, y: height - v * unit, width: W - 8, height: v * unit, rx: 3 }));
      svg.append(s("text", { x: x + (W - 8) / 2, y: height + 15, "text-anchor": "middle" }, v));
    });
    const by = {};
    for (const [n, i] of Object.entries(p.pointers || {})) if (i != null) (by[i] = by[i] || []).push(n);
    for (const [i, names] of Object.entries(by)) svg.append(s("text", { class: "ptr", x: i * W + W / 2, y: height + 32, "text-anchor": "middle" }, "▲ " + names.join(",")));
    return label(p, svg);
  };

  // Tree layout. node = {label, children:[...], cls, note, edge, edgeCls}. binary: children = [left, right] (null allowed)
  function layoutTree(root, binary) {
    const nodes = [], edges = [];
    let counter = 0, depth = 0;
    if (!root) return { nodes, edges, width: 0, depth: 0 };
    if (binary) {
      (function walk(n, d) {
        if (!n) return;
        const ch = n.children || [];
        walk(ch[0], d + 1);
        n._x = counter++; n._y = d; depth = Math.max(depth, d); nodes.push(n);
        walk(ch[1], d + 1);
      })(root, 0);
    } else {
      (function walk(n, d) {
        n._y = d; depth = Math.max(depth, d);
        const ch = (n.children || []).filter(Boolean);
        if (!ch.length) n._x = counter++;
        else { ch.forEach((c) => walk(c, d + 1)); n._x = (ch[0]._x + ch[ch.length - 1]._x) / 2; }
        nodes.push(n);
      })(root, 0);
    }
    for (const n of nodes) for (const c of (n.children || [])) if (c) edges.push({ a: n, b: c });
    return { nodes, edges, width: counter, depth };
  }

  // {type:'tree', label, root, binary, gapX, gapY}
  R.tree = (p) => {
    const { nodes, edges, width, depth } = layoutTree(p.root, p.binary);
    const gx = p.gapX || 52, gy = p.gapY || 66, r = 17;
    const W = Math.max(1, width) * gx + 20, H = (depth + 1) * gy + 10;
    const X = (n) => n._x * gx + gx / 2 + 10, Y = (n) => n._y * gy + 24;
    const svg = s("svg", { class: "viz-svg", width: W, height: H, viewBox: `0 0 ${W} ${H}` });
    if (!p.root) { svg.append(s("text", { x: 10, y: 24, class: "elabel" }, "(empty)")); return label(p, svg); }
    for (const { a, b } of edges) {
      svg.append(s("line", { class: "edge " + (b.edgeCls || ""), x1: X(a), y1: Y(a), x2: X(b), y2: Y(b) }));
      if (b.edge != null) svg.append(s("text", { class: "elabel", x: (X(a) + X(b)) / 2 + (X(b) >= X(a) ? 6 : -6), y: (Y(a) + Y(b)) / 2, "text-anchor": X(b) >= X(a) ? "start" : "end" }, b.edge));
    }
    for (const n of nodes) {
      svg.append(s("circle", { class: "n-circle " + (n.cls || ""), cx: X(n), cy: Y(n), r: n.small ? 11 : r }));
      svg.append(s("text", { x: X(n), y: Y(n) + 4.5, "text-anchor": "middle", style: n.label && String(n.label).length > 3 ? "font-size:10px" : "" }, n.label == null ? "" : fmt(n.label)));
      if (n.note != null) svg.append(s("text", { class: "note", x: X(n) + r + 3, y: Y(n) - r + 4 }, n.note));
      if (n.under != null) svg.append(s("text", { class: "elabel", x: X(n), y: Y(n) + r + 13, "text-anchor": "middle" }, n.under));
    }
    return label(p, svg);
  };

  function arrowDefs(svg) {
    const id = "ah" + Math.random().toString(36).slice(2, 8);
    svg.append(s("defs", {}, s("marker", { id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" },
      s("path", { d: "M0,0 L10,5 L0,10 z", class: "arrowhead" }))));
    return id;
  }

  // {type:'graph', label, nodes:[{id, label, x, y, cls, note}], edges:[{u, v, w, cls}], directed, scale}
  R.graph = (p) => {
    const nodes = p.nodes || [];
    const sc = p.scale || 90, r = 19, pad = 34;
    const xs = nodes.map((n) => n.x), ys = nodes.map((n) => n.y);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const W = (Math.max(...xs) - minX) * sc + pad * 2, H = (Math.max(...ys) - minY) * sc + pad * 2;
    const pos = {};
    for (const n of nodes) pos[n.id] = { x: (n.x - minX) * sc + pad, y: (n.y - minY) * sc + pad };
    const svg = s("svg", { class: "viz-svg", width: W, height: H, viewBox: `0 0 ${W} ${H}` });
    const aid = p.directed ? arrowDefs(svg) : null;
    for (const e of p.edges || []) {
      const a = pos[e.u], b = pos[e.v];
      if (!a || !b) continue;
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const x1 = a.x + ux * r, y1 = a.y + uy * r, x2 = b.x - ux * (r + (p.directed ? 3 : 0)), y2 = b.y - uy * (r + (p.directed ? 3 : 0));
      const curve = e.curve || 0;
      if (curve) {
        const mx = (x1 + x2) / 2 - uy * curve, my = (y1 + y2) / 2 + ux * curve;
        svg.append(s("path", { class: "edge " + (e.cls || ""), d: `M${x1},${y1} Q${mx},${my} ${x2},${y2}`, "marker-end": aid ? `url(#${aid})` : null }));
      } else {
        svg.append(s("line", { class: "edge " + (e.cls || ""), x1, y1, x2, y2, "marker-end": aid ? `url(#${aid})` : null }));
      }
      if (e.w != null) {
        const mx = (a.x + b.x) / 2 - uy * (12 + curve / 2), my = (a.y + b.y) / 2 + ux * (12 + curve / 2);
        svg.append(s("text", { class: "elabel", x: mx, y: my + 4, "text-anchor": "middle", style: "font-weight:700" }, e.w));
      }
    }
    for (const n of nodes) {
      const q = pos[n.id];
      svg.append(s("circle", { class: "n-circle " + (n.cls || ""), cx: q.x, cy: q.y, r }));
      svg.append(s("text", { x: q.x, y: q.y + 4.5, "text-anchor": "middle" }, n.label != null ? n.label : n.id));
      if (n.note != null) svg.append(s("text", { class: "note", x: q.x, y: q.y - r - 6, "text-anchor": "middle" }, fmt(n.note)));
    }
    return label(p, svg);
  };

  // {type:'llist', label, nodes:[{id, val, cls}], next:{id: id|null}, pointers:{name: id|null}}
  R.llist = (p) => {
    const nodes = p.nodes || [];
    const BW = 46, GAP = 40, X0 = 14, Y = 52;
    const W = nodes.length * (BW + GAP) + 40;
    const idx = {};
    nodes.forEach((n, i) => (idx[n.id] = i));
    const by = {};
    for (const [name, id] of Object.entries(p.pointers || {})) if (id != null && idx[id] != null) (by[idx[id]] = by[idx[id]] || []).push(name);
    const maxPtr = Math.max(0, ...Object.values(by).map((a) => a.length));
    const svg = s("svg", { class: "viz-svg", width: W, height: Y + 70 + maxPtr * 13, viewBox: `0 0 ${W} ${Y + 70 + maxPtr * 13}` });
    const aid = arrowDefs(svg);
    const cx = (i) => X0 + i * (BW + GAP);
    nodes.forEach((n, i) => {
      const nx = (p.next || {})[n.id];
      const x1 = cx(i) + BW;
      if (nx == null) {
        svg.append(s("text", { class: "elabel", x: x1 + 6, y: Y + 4 }, "→∅"));
      } else if (idx[nx] === i + 1) {
        svg.append(s("line", { class: "edge", x1, y1: Y, x2: cx(i + 1) - 3, y2: Y, "marker-end": `url(#${aid})` }));
      } else if (idx[nx] != null) {
        const j = idx[nx], back = j <= i;
        const sx = back ? cx(i) + BW / 2 : x1, tx = cx(j) + BW / 2;
        const dy = back ? -38 - Math.abs(i - j) * 4 : 38 + Math.abs(i - j) * 4;
        const sy = back ? Y - 17 : Y + 17;
        svg.append(s("path", { class: "edge" + (back ? " vis" : ""), d: `M${sx},${sy} C${sx},${sy + dy} ${tx},${sy + dy} ${tx},${back ? Y - 20 : Y + 20}`, "marker-end": `url(#${aid})` }));
      }
    });
    nodes.forEach((n, i) => {
      svg.append(s("rect", { class: "node-rect " + (n.cls || ""), x: cx(i), y: Y - 17, width: BW, height: 34, rx: 7 }));
      svg.append(s("text", { x: cx(i) + BW / 2, y: Y + 5, "text-anchor": "middle" }, fmt(n.val)));
      if (by[i]) by[i].forEach((name, k) => svg.append(s("text", { class: "ptr", x: cx(i) + BW / 2, y: Y + 34 + 14 + k * 13, "text-anchor": "middle" }, (k === 0 ? "▲ " : "") + name)));
    });
    return label(p, svg);
  };

  // {type:'intervals', label, items:[{s, e, label, cls}], marker: x, min, max}
  R.intervals = (p) => {
    const items = p.items || [];
    const min = p.min != null ? p.min : Math.min(0, ...items.map((i) => i.s));
    const max = p.max != null ? p.max : Math.max(1, ...items.map((i) => i.e));
    const U = Math.max(14, Math.min(48, 560 / (max - min || 1))), RH = 28, X0 = 30;
    const W = (max - min) * U + X0 * 2, H = items.length * RH + 40;
    const X = (v) => X0 + (v - min) * U;
    const svg = s("svg", { class: "viz-svg", width: W, height: H, viewBox: `0 0 ${W} ${H}` });
    const step = Math.ceil((max - min) / 20) || 1;
    for (let v = min; v <= max; v += step) {
      svg.append(s("line", { class: "axis", x1: X(v), y1: 4, x2: X(v), y2: H - 22 }));
      svg.append(s("text", { class: "elabel", x: X(v), y: H - 6, "text-anchor": "middle" }, v));
    }
    items.forEach((it, k) => {
      const y = 8 + k * RH;
      svg.append(s("rect", { class: "node-rect " + (it.cls || ""), x: X(it.s), y, width: Math.max(4, (it.e - it.s) * U), height: RH - 8, rx: 5 }));
      svg.append(s("text", { x: X(it.s) + 5, y: y + 15, style: "font-size:11px" }, it.label != null ? it.label : `[${it.s},${it.e}]`));
    });
    if (p.marker != null) svg.append(s("line", { class: "marker-line", x1: X(p.marker), y1: 0, x2: X(p.marker), y2: H - 20 }));
    return label(p, svg);
  };

  // {type:'bits', label, width, rows:[{label, value, cls:{bit: cls}}]}
  R.bits = (p) => {
    const w = p.width || 8;
    const head = h("tr", {}, h("td", { class: "lbl" }), Array.from({ length: w }, (_, k) => h("th", {}, w - 1 - k)), h("td", { class: "dec" }));
    const rows = (p.rows || []).map((row) => {
      const v = row.value >>> 0;
      return h("tr", {}, h("td", { class: "lbl" }, row.label),
        Array.from({ length: w }, (_, k) => {
          const bit = w - 1 - k, on = (v >>> bit) & 1;
          return h("td", { class: (on ? "one " : "") + ((row.cls || {})[bit] || "") }, on);
        }), h("td", { class: "dec" }, "= " + (row.show != null ? row.show : row.value)));
    });
    return label(p, h("table", { class: "bits" }, head, rows));
  };

  // {type:'text', label, html}
  R.text = (p) => label(p, h("div", { html: p.html }));

  // {type:'row', panels:[...]}  lay out several panels side by side
  R.row = (p, prev) => h("div", { class: "panels-row" }, (p.panels || []).map((q, i) => renderPanel(q, prev && prev.panels && prev.panels[i])));

  function renderPanel(p, prev) {
    const f = R[p.type];
    if (!f) return h("div", { class: "viz-error" }, "unknown panel type " + p.type);
    return f(p, prev && prev.type === p.type ? prev : null);
  }
  V.renderPanel = renderPanel;

  // ------------------------------------------------------------------ recorder
  class Recorder {
    constructor() { this.steps = []; }
    step(line, msg, panels) {
      if (this.steps.length > 4000) throw new Error("Too many steps: use a smaller input.");
      this.steps.push({ line, msg, panels: structuredClone(panels) });
    }
  }

  // ------------------------------------------------------------------ input parsing
  function parseInput(spec, text) {
    const t = String(text).trim();
    switch (spec.type) {
      case "number": {
        const n = Number(t);
        if (t === "" || Number.isNaN(n)) throw new Error(`${spec.label || spec.name}: expected a number`);
        return n;
      }
      case "array": case "numbers": {
        if (t === "") return [];
        const arr = t.replace(/^\[|\]$/g, "").split(/[\s,]+/).filter(Boolean).map(Number);
        if (arr.some(Number.isNaN)) throw new Error(`${spec.label || spec.name}: expected numbers separated by commas`);
        return arr;
      }
      case "strings": return t === "" ? [] : t.replace(/^\[|\]$/g, "").split(/[\s,]+/).filter(Boolean).map((x) => x.replace(/^["']|["']$/g, ""));
      case "json": try { return JSON.parse(t); } catch (e) { throw new Error(`${spec.label || spec.name}: invalid JSON`); }
      default: return text;
    }
  }

  V.parseInput = parseInput;
  V.Recorder = Recorder;

  // ------------------------------------------------------------------ player UI
  V.register = function (def) { V.def = def; if (V._onRegister) V._onRegister(def); };

  V.mount = function (def, root) {
    let steps = [], idx = 0, timer = null;
    const inputEls = {};
    const errEl = h("div", { class: "viz-error" });
    const inputs = h("div", { class: "viz-inputs" },
      (def.inputs || []).map((spec) => {
        const el = h("input", { type: "text", value: spec.value, class: spec.wide ? "wide" : "", spellcheck: "false" });
        el.addEventListener("keydown", (e) => { if (e.key === "Enter") build(); });
        inputEls[spec.name] = el;
        return h("label", {}, spec.label || spec.name, el);
      }),
      h("button", { class: "btn primary", onclick: () => build() }, "▶ Run"),
      def.presets ? h("span", { style: "display:flex;gap:6px;flex-wrap:wrap" }, def.presets.map((pr) =>
        h("button", { class: "btn", onclick: () => { for (const [k, v] of Object.entries(pr.values)) inputEls[k].value = v; build(); } }, pr.label))) : null,
      errEl);

    const stage = h("div", { class: "viz-stage" });
    const msg = h("div", { class: "msg" });
    const code = h("div", { class: "code" });
    const setCode = (input) => code.replaceChildren(...(typeof def.code === "function" ? def.code(input) : def.code || []).map((line) => h("div", {}, line || " ")));
    const range = h("input", { type: "range", min: 0, max: 0, value: 0 });
    const counter = h("span", { class: "counter" });
    const speed = h("select", { title: "speed" }, [["Slow", 1400], ["Normal", 800], ["Fast", 350], ["Turbo", 120]].map(([n, v]) => h("option", { value: v, selected: v === 800 ? "selected" : null }, n)));
    const playBtn = h("button", { class: "btn", title: "Play / pause (space)" }, "▶");
    const btn = (label, title, f) => h("button", { class: "btn", title, onclick: f }, label);
    const controls = h("div", { class: "controls" },
      btn("⏮", "First step (Home)", () => go(0)), btn("◀", "Previous (←)", () => go(idx - 1)), playBtn,
      btn("▶|", "Next (→)", () => go(idx + 1)), btn("⏭", "Last step (End)", () => go(steps.length - 1)), range, counter, speed);

    playBtn.addEventListener("click", toggle);
    range.addEventListener("input", () => go(+range.value));

    root.append(
      h("div", { class: "card", style: "margin-bottom:14px" }, inputs),
      h("div", { class: "viz-layout" },
        h("div", { class: "card" }, h("div", { style: "margin-bottom:12px" }, controls), stage),
        h("div", { class: "viz-side" }, msg, h("div", { class: "card", style: "padding:6px" }, h("div", { class: "plabel", style: "padding:4px 10px;font-size:.78rem;color:var(--muted);font-weight:600" }, "PSEUDO-CODE"), code))));

    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      if (e.key === "ArrowRight") { go(idx + 1); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { go(idx - 1); e.preventDefault(); }
      else if (e.key === " ") { toggle(); e.preventDefault(); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(steps.length - 1);
    });

    function stop() { if (timer) { clearInterval(timer); timer = null; } playBtn.textContent = "▶"; }
    function toggle() {
      if (timer) return stop();
      if (idx >= steps.length - 1) go(0);
      playBtn.textContent = "⏸";
      timer = setInterval(() => { if (idx >= steps.length - 1) stop(); else go(idx + 1, true); }, +speed.value);
    }
    speed.addEventListener("change", () => { if (timer) { stop(); toggle(); } });

    function go(i, fromTimer) {
      if (!steps.length) return;
      if (!fromTimer) stop();
      idx = Math.max(0, Math.min(steps.length - 1, i));
      const st = steps[idx], prev = steps[idx - 1];
      range.max = steps.length - 1; range.value = idx;
      counter.textContent = `${idx + 1} / ${steps.length}`;
      msg.innerHTML = st.msg || "";
      msg.classList.toggle("done", idx === steps.length - 1);
      const lines = Array.isArray(st.line) ? st.line : [st.line];
      [...code.children].forEach((el, k) => el.classList.toggle("on", lines.includes(k + 1)));
      stage.replaceChildren(...(st.panels || []).map((p, k) => renderPanel(p, prev && prev.panels && prev.panels[k])));
    }

    function build() {
      stop();
      errEl.textContent = "";
      try {
        const input = {};
        for (const spec of def.inputs || []) input[spec.name] = parseInput(spec, inputEls[spec.name].value);
        const err = def.validate && def.validate(input);
        if (err) throw new Error(err);
        const rec = new Recorder();
        setCode(input);
        def.run(input, rec);
        steps = rec.steps;
        const want = +new URLSearchParams(location.search).get("step");
        go(want > 0 && !build.ran ? want - 1 : 0);
        build.ran = true;
        const params = new URLSearchParams(location.search);
        for (const spec of def.inputs || []) params.set(spec.name, inputEls[spec.name].value);
        history.replaceState(null, "", "?" + params.toString());
      } catch (e) {
        errEl.textContent = e.message;
        console.error(e);
      }
    }

    // inputs from the URL (shareable links)
    const params = new URLSearchParams(location.search);
    for (const spec of def.inputs || []) if (params.has(spec.name)) inputEls[spec.name].value = params.get(spec.name);
    build();
  };

  // ------------------------------------------------------------------ helpers for algorithm files
  // Build a binary tree object from a LeetCode-style level-order array (null = missing).
  V.treeFromArray = function (arr) {
    if (!arr.length || arr[0] == null) return null;
    let uid = 0;
    const mk = (v) => ({ id: uid++, val: v, left: null, right: null });
    const root = mk(arr[0]);
    const q = [root];
    let i = 1;
    while (q.length && i < arr.length) {
      const n = q.shift();
      if (i < arr.length && arr[i] != null) { n.left = mk(arr[i]); q.push(n.left); }
      i++;
      if (i < arr.length && arr[i] != null) { n.right = mk(arr[i]); q.push(n.right); }
      i++;
    }
    return root;
  };
  // Convert {val,left,right} into a renderable tree; style(node) -> {cls, note, under}
  V.treeView = function (n, style) {
    if (!n) return null;
    const st = (style && style(n)) || {};
    return { label: n.val, cls: st.cls, note: st.note, under: st.under, children: [V.treeView(n.left, style), V.treeView(n.right, style)] };
  };
  V.parseTreeArray = function (text) {
    return String(text).replace(/^\[|\]$/g, "").split(",").map((x) => x.trim()).filter((x) => x !== "").map((x) => (x === "null" || x === "#" ? null : Number(x)));
  };
  // Deterministic force-directed layout (Fruchterman-Reingold). edges: [[u, v], ...]
  V.forceLayout = function (ids, edges, iterations) {
    const n = ids.length, init = V.circleLayout(n, Math.max(1.4, n / 3)), p = {};
    ids.forEach((id, i) => (p[id] = { x: init[i].x, y: init[i].y }));
    const k = 1.5, iters = iterations || 400;
    for (let it = 0; it < iters; it++) {
      const disp = {};
      ids.forEach((id) => (disp[id] = { x: 0, y: 0 }));
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = p[ids[i]], b = p[ids[j]];
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.max(0.05, Math.hypot(dx, dy)), f = (k * k) / d;
        disp[ids[i]].x += (dx / d) * f; disp[ids[i]].y += (dy / d) * f;
        disp[ids[j]].x -= (dx / d) * f; disp[ids[j]].y -= (dy / d) * f;
      }
      for (const [u, v] of edges) {
        if (u === v || !p[u] || !p[v]) continue;
        const a = p[u], b = p[v];
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.max(0.05, Math.hypot(dx, dy)), f = (d * d) / k;
        disp[u].x -= (dx / d) * f; disp[u].y -= (dy / d) * f;
        disp[v].x += (dx / d) * f; disp[v].y += (dy / d) * f;
      }
      const temp = 0.6 * (1 - it / iters) + 0.01;
      for (const id of ids) {
        const d = disp[id], l = Math.hypot(d.x, d.y) || 1;
        p[id].x += (d.x / l) * Math.min(l, temp);
        p[id].y += (d.y / l) * Math.min(l, temp);
      }
    }
    return p;
  };
  V.circleLayout = function (n, radius) {
    const r = radius || Math.max(1.2, n / 3.2);
    return Array.from({ length: n }, (_, i) => ({ x: r + r * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), y: r + r * Math.sin((2 * Math.PI * i) / n - Math.PI / 2) }));
  };
})();
