/* Shared site logic: navigation, progress storage (localStorage), schedule + spaced repetition. */
(function () {
  "use strict";
  const D = window.DSA;
  const App = (window.App = {});
  const KEY = "dsa-practice-progress-v1";
  App.REVIEW_OFFSETS = [3, 10, 30];
  App.REVIEW_LANGS = ["JavaScript", "Python", "JavaScript"];

  // ---------------------------------------------------------------- base path (works on Pages, locally and from /viz/)
  App.base = document.currentScript ? document.currentScript.src.replace(/assets\/app\.js.*$/, "") : "./";

  // ---------------------------------------------------------------- lookups
  App.topics = D.topics;
  App.byNum = {};
  App.topicOf = {};
  for (const t of D.topics) for (const p of t.problems) { App.byNum[p.n] = p; App.topicOf[p.n] = t; }
  App.topicById = Object.fromEntries(D.topics.map((t) => [t.id, t]));
  App.theoryUrl = (t) => `${D.repo}/blob/${D.branch}/topics/${t.id}/README.md`;
  App.hintsUrl = (t, p) => `${D.repo}/blob/${D.branch}/topics/${t.id}/HINTS.md#${p.n}`;
  App.solvedUrl = (t, p) => `${D.repo}/tree/${D.branch}/topics/${t.id}/solved/${p.dir}`;
  App.practiceUrl = (t, p) => `${D.repo}/tree/${D.branch}/topics/${t.id}/practice/${p.dir}`;
  App.vizUrl = (id) => `${App.base}viz.html?id=${id}`;
  App.topicUrl = (t) => `${App.base}topic.html?t=${t.id}`;
  App.diffName = { E: "Easy", M: "Medium", H: "Hard" };
  App.tierName = { nc: "NeetCode 150", core: "Core extra", bonus: "Bonus" };

  // ---------------------------------------------------------------- dates (local, YYYY-MM-DD)
  App.iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  App.parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  App.addDays = (s, n) => { const d = App.parse(s); d.setDate(d.getDate() + n); return App.iso(d); };
  App.today = () => App.iso(new Date());
  App.diffDays = (a, b) => Math.round((App.parse(b) - App.parse(a)) / 86400000);
  App.nextMonday = () => { const d = new Date(); const k = (8 - d.getDay()) % 7; d.setDate(d.getDate() + (d.getDay() === 1 ? 0 : k)); return App.iso(d); };
  App.pretty = (s) => App.parse(s).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

  // ---------------------------------------------------------------- storage
  App.load = () => {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.solved) return s; } catch (e) { /* ignore */ }
    return { start: App.nextMonday(), solved: {} };
  };
  App.save = (s) => localStorage.setItem(KEY, JSON.stringify(s));
  App.state = App.load();
  App.isSolved = (n) => !!App.state.solved[n];
  App.toggleSolved = (n, on) => {
    const s = App.state;
    if (on) s.solved[n] = s.solved[n] || { date: App.today(), reviews: [] };
    else delete s.solved[n];
    App.save(s);
  };
  App.markReviewed = (n, lang) => {
    const r = App.state.solved[n];
    if (!r) return;
    r.reviews.push({ date: App.today(), lang });
    App.save(App.state);
  };
  App.export = () => {
    const blob = new Blob([JSON.stringify(App.state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `dsa-progress-${App.today()}.json`;
    a.click();
  };
  App.import = (file, done) => {
    const fr = new FileReader();
    fr.onload = () => {
      try { const s = JSON.parse(fr.result); if (!s.solved) throw new Error("bad file"); App.state = s; App.save(s); done && done(); }
      catch (e) { alert("Could not import: " + e.message); }
    };
    fr.readAsText(file);
  };

  // ---------------------------------------------------------------- spaced repetition
  // returns [{n, due, k (0-based review number), lang, overdue}]
  App.dueReviews = (onDate) => {
    const day = onDate || App.today();
    const out = [];
    for (const [n, r] of Object.entries(App.state.solved)) {
      const k = r.reviews.length;
      if (k >= App.REVIEW_OFFSETS.length || !App.byNum[n]) continue;
      const due = App.addDays(r.date, App.REVIEW_OFFSETS[k]);
      if (due <= day) out.push({ n: +n, due, k, lang: App.REVIEW_LANGS[k], overdue: App.diffDays(due, day) });
    }
    return out.sort((a, b) => a.due.localeCompare(b.due));
  };

  // ---------------------------------------------------------------- schedule
  // flat list of {date, week, dow, type, items, theory}
  App.calendar = () => {
    const out = [];
    D.schedule.weeks.forEach((w, wi) => w.forEach((d, di) => out.push({ ...d, week: wi + 1, dow: di, date: App.addDays(App.state.start, wi * 7 + di) })));
    return out;
  };

  // ---------------------------------------------------------------- UI helpers
  App.h = function h(tag, attrs, ...kids) {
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
  };
  App.topbar = (active) => {
    const h = App.h;
    const link = (href, text, key) => h("a", { href: App.base + href, class: active === key ? "active" : "" }, text);
    document.body.prepend(h("header", { class: "topbar" },
      h("a", { class: "brand", href: App.base + "index.html" }, "🧭 DSA Practice"),
      h("nav", {}, link("index.html", "Roadmap", "home"), link("plan.html", "16-week plan", "plan"), link("visualizers.html", "Visualizers", "viz")),
      h("span", { class: "spacer" }),
      h("a", { href: D.repo, target: "_blank", rel: "noopener" }, "GitHub ↗")));
  };
  App.pill = (cls, text) => App.h("span", { class: "pill " + cls }, text);
  App.topicProgress = (t, tiers) => {
    const list = t.problems.filter((p) => !tiers || tiers.includes(p.tier));
    const done = list.filter((p) => App.isSolved(p.n)).length;
    return { done, total: list.length, pct: list.length ? Math.round((done / list.length) * 100) : 0 };
  };
})();
