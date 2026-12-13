#!/usr/bin/env python3
"""Generate everything derived from data/topics/*.json.

  - topics/<topic>/README.md   : problem table between the PROBLEMS markers
  - topics/<topic>/HINTS.md    : 3-level hints for every problem
  - topics/<topic>/practice/*  : Java stubs (never overwritten)
  - README.md                  : topic overview table between the TOPICS markers
  - docs/assets/data.js        : data + 16-week schedule for the website

Run:  ./run.sh build      (or python3 scripts/build.py)
"""
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "https://github.com/kirothanh/dsa-practice"
PAGES = "https://kirothanh.github.io/dsa-practice"
BRANCH = "main"

DIFF = {"E": "Easy", "M": "Medium", "H": "Hard"}
DIFF_ICON = {"E": "🟢", "M": "🟡", "H": "🔴"}
TIER_ICON = {"nc": "⭐", "core": "➕", "bonus": "🎁"}
TIER_NAME = {"nc": "NeetCode 150", "core": "Core extra", "bonus": "Bonus"}

# Schedule settings: 16 weeks, Mon-Fri new problems, Sat review, Sun rest.
WEEKS = 16
NEW_DAYS_PER_WEEK = 5
LOAD = {"E": 1.0, "M": 1.6, "H": 2.4}   # rough "effort units" (1 unit ~ 25 min)
THEORY_LOAD = 1.5                        # reading theory + playing visualizers on a topic's first day


def load_topics():
    topics = []
    for f in sorted((ROOT / "data" / "topics").glob("*.json")):
        t = json.loads(f.read_text(encoding="utf-8"))
        for p in t["problems"]:
            p["dir"] = f"{p['n']:04d}-{p['s']}"
            p["url"] = f"https://leetcode.com/problems/{p['s']}/"
        topics.append(t)
    return topics


def problem_paths(topic, p):
    base = Path("topics") / topic["id"]
    return base / "practice" / p["dir"], base / "solved" / p["dir"]


# --------------------------------------------------------------------------- markdown

def premium_note(p):
    if "premium" in p:
        lc = p["premium"]["lintcode"]
        return f" 🔒 <sub>premium, free on [LintCode {lc}](https://www.lintcode.com/problem/{lc}/)</sub>"
    return ""


def problems_table(topic):
    rows = [
        "| # | Problem | Difficulty | Tier | Hints | Your code | Reference solution |",
        "|---:|---|---|:---:|:---:|---|---|",
    ]
    for p in topic["problems"]:
        practice, solved = problem_paths(topic, p)
        sol = f"[✅ Java · JS · Python](solved/{p['dir']}/)" if p.get("rep") else ""
        rows.append(
            f"| {p['n']} | [{p['t']}]({p['url']}){premium_note(p)} | {DIFF_ICON[p['d']]} {DIFF[p['d']]} "
            f"| {TIER_ICON[p['tier']]} | [💡](HINTS.md#{p['n']}) | [stub](practice/{p['dir']}/) | {sol} |"
        )
    counts = {k: sum(1 for p in topic["problems"] if p["tier"] == k) for k in TIER_ICON}
    legend = (
        f"\n**{len(topic['problems'])} problems**: ⭐ NeetCode 150 ({counts['nc']}) · "
        f"➕ core extra ({counts['core']}) · 🎁 bonus ({counts['bonus']}). "
        "⭐ and ➕ are in the 16-week schedule; 🎁 are optional extra practice.\n"
    )
    return "\n".join(rows) + "\n" + legend


def hints_md(topic):
    out = [f"# Hints: {topic['title']}\n",
           "Open one level at a time. Try for 10-15 minutes before opening the next level.\n",
           "Level 1 names the **pattern**, level 2 gives the **key idea**, level 3 is **pseudo-code**.\n",
           f"[← back to the theory](README.md)\n"]
    for p in topic["problems"]:
        out.append(f'<a id="{p["n"]}"></a>\n### {p["n"]}. {p["t"]}  {DIFF_ICON[p["d"]]} {TIER_ICON[p["tier"]]}\n')
        out.append(f"[LeetCode]({p['url']})" + (f" · [reference solution](solved/{p['dir']}/)" if p.get("rep") else "") + "\n")
        labels = ["1 · Pattern", "2 · Key idea", "3 · Pseudo-code"]
        for i, h in enumerate(p["h"]):
            body = f"\n```text\n{h}\n```\n" if i == 2 else f"\n{h}\n"
            out.append(f"<details><summary>{labels[i]}</summary>\n{body}\n</details>\n")
    return "\n".join(out)


def replace_block(text, name, content):
    start, end = f"<!-- {name}:START -->", f"<!-- {name}:END -->"
    pattern = re.compile(re.escape(start) + r".*?" + re.escape(end), re.S)
    block = f"{start}\n{content}\n{end}"
    if pattern.search(text):
        return pattern.sub(lambda _m: block, text)
    return text.rstrip() + "\n\n" + block + "\n"


JAVA_STUB = """// {n}. {t}  ({diff})
// {url}
// Topic: {topic} · Hints: ../../HINTS.md#{n}
//
// Workflow
//   1. Solve it on LeetCode (Java first).
//   2. Paste your Accepted solution below and fill in the notes.
//   3. On a review day re-solve it in another language:  ./run.sh new {n} js   (or py)
//
// Time:  O(?)
// Space: O(?)
// Pattern / key insight:
//

class Solution {{
    // paste your solution here
}}
"""


def write_stubs(topic):
    created = 0
    for p in topic["problems"]:
        practice, _ = problem_paths(topic, p)
        f = ROOT / practice / "Solution.java"
        if f.exists():
            continue
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(JAVA_STUB.format(n=p["n"], t=p["t"], diff=DIFF[p["d"]], url=p["url"], topic=topic["title"]),
                     encoding="utf-8")
        created += 1
    return created


def topics_table(topics):
    rows = ["| # | Topic | Problems | ⭐ / ➕ / 🎁 | Interactive visualizers |", "|---:|---|---:|:---:|---|"]
    for i, t in enumerate(topics, 1):
        c = {k: sum(1 for p in t["problems"] if p["tier"] == k) for k in TIER_ICON}
        viz = " · ".join(f"[{v['title']}]({PAGES}/viz.html?id={v['id']})" for v in t["visualizers"])
        rows.append(f"| {i} | [{t['title']}](topics/{t['id']}/README.md) | {len(t['problems'])} "
                    f"| {c['nc']} / {c['core']} / {c['bonus']} | {viz} |")
    total = sum(len(t["problems"]) for t in topics)
    rows.append(f"| | **Total** | **{total}** | | **{sum(len(t['visualizers']) for t in topics)} visualizers** |")
    return "\n".join(rows)


# --------------------------------------------------------------------------- schedule

def build_schedule(topics):
    """Spread the scheduled problems (nc + core) evenly over the new-problem days by effort."""
    items = []  # (topic_id, problem_number, load)
    for t in topics:
        first = True
        for p in t["problems"]:
            if p["tier"] == "bonus":
                continue
            load = LOAD[p["d"]] + (THEORY_LOAD if first else 0)
            items.append((t["id"], p["n"], load, first))
            first = False
    total = sum(i[2] for i in items)
    days_n = WEEKS * NEW_DAYS_PER_WEEK
    per_day = total / days_n
    days = [{"items": [], "theory": [], "load": 0.0} for _ in range(days_n)]
    acc = 0.0
    for tid, n, load, first in items:
        mid = acc + load / 2
        d = min(days_n - 1, int(mid / per_day))
        days[d]["items"].append(n)
        days[d]["load"] += load
        if first:
            days[d]["theory"].append(tid)
        acc += load
    weeks = []
    for w in range(WEEKS):
        wd = []
        for k in range(NEW_DAYS_PER_WEEK):
            d = days[w * NEW_DAYS_PER_WEEK + k]
            wd.append({"type": "new", "items": d["items"], "theory": d["theory"], "load": round(d["load"], 1)})
        wd.append({"type": "review"})
        wd.append({"type": "rest"})
        weeks.append(wd)
    return {"weeks": weeks, "unitsPerDay": round(per_day, 2), "minutesPerUnit": 25}


# --------------------------------------------------------------------------- main

def main():
    topics = load_topics()
    stubs = 0
    for t in topics:
        tdir = ROOT / "topics" / t["id"]
        tdir.mkdir(parents=True, exist_ok=True)
        readme = tdir / "README.md"
        text = readme.read_text(encoding="utf-8") if readme.exists() else f"# {t['title']}\n\n> Theory coming soon.\n"
        readme.write_text(replace_block(text, "PROBLEMS", problems_table(t)), encoding="utf-8")
        (tdir / "HINTS.md").write_text(hints_md(t), encoding="utf-8")
        stubs += write_stubs(t)

    root_readme = ROOT / "README.md"
    if root_readme.exists():
        root_readme.write_text(replace_block(root_readme.read_text(encoding="utf-8"), "TOPICS", topics_table(topics)),
                               encoding="utf-8")

    schedule = build_schedule(topics)
    site = {
        "repo": REPO, "branch": BRANCH, "pages": PAGES,
        "topics": [
            {k: t[k] for k in ("id", "title", "deps", "summary", "visualizers")} |
            {"problems": [{k: p[k] for k in ("n", "t", "s", "d", "tier", "h", "dir", "url") if k in p} |
                          ({"rep": True} if p.get("rep") else {}) |
                          ({"premium": p["premium"]} if "premium" in p else {}) for p in t["problems"]]}
            for t in topics
        ],
        "schedule": schedule,
    }
    out = ROOT / "docs" / "assets" / "data.js"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("// Generated by scripts/build.py. Do not edit by hand.\nwindow.DSA = "
                   + json.dumps(site, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")

    n_sched = sum(len(d["items"]) for w in schedule["weeks"] for d in w if d["type"] == "new")
    loads = [d["load"] for w in schedule["weeks"] for d in w if d["type"] == "new"]
    print(f"topics={len(topics)} problems={sum(len(t['problems']) for t in topics)} scheduled={n_sched} "
          f"new stubs={stubs} units/day={schedule['unitsPerDay']} (~{math.ceil(schedule['unitsPerDay']*25)} min) "
          f"max day load={max(loads)}")


if __name__ == "__main__":
    main()
