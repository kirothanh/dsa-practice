#!/usr/bin/env python3
"""Helper commands behind ./run.sh. See README.md#commands."""
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANGS = {"java": "Solution.java", "js": "solution.js", "py": "solution.py"}


def problems():
    for f in sorted((ROOT / "data" / "topics").glob("*.json")):
        t = json.loads(f.read_text(encoding="utf-8"))
        for p in t["problems"]:
            yield t, p


def find(n):
    for t, p in problems():
        if p["n"] == n:
            d = f"{p['n']:04d}-{p['s']}"
            return t, p, ROOT / "topics" / t["id"] / "practice" / d, ROOT / "topics" / t["id"] / "solved" / d
    sys.exit(f"Problem {n} is not in the roadmap.")


def run_one(folder, lang):
    """Run the self-contained test file for one language. Returns True/False/None (skipped)."""
    f = folder / LANGS[lang]
    if not f.exists():
        return None
    if lang == "java":
        if not shutil.which("java"):
            print("  java: skipped (no JDK found)")
            return None
        cmd = ["java", f.name]
    elif lang == "py":
        cmd = [sys.executable, f.name]
    else:
        if not shutil.which("node"):
            print("  js:   skipped (install Node 18+ to run JavaScript tests)")
            return None
        cmd = ["node", f.name]
    r = subprocess.run(cmd, cwd=folder, capture_output=True, text=True)
    ok = r.returncode == 0
    print(f"  {lang:<5} {'PASS' if ok else 'FAIL'}")
    if not ok:
        print((r.stdout + r.stderr).strip()[-2000:])
    return ok


def cmd_test(args):
    n = int(args[0])
    t, p, _, solved = find(n)
    if not solved.exists():
        sys.exit(f"{n}. {p['t']} has no reference solution (only the ✅ representative problems do).")
    print(f"{n}. {p['t']}")
    langs = [args[1]] if len(args) > 1 else list(LANGS)
    results = [run_one(solved, lang) for lang in langs]
    sys.exit(1 if False in results else 0)


def cmd_test_all(_):
    failed, passed = [], 0
    for t, p in problems():
        if not p.get("rep"):
            continue
        _, _, _, solved = find(p["n"])
        print(f"{p['n']}. {p['t']}")
        for lang in LANGS:
            r = run_one(solved, lang)
            if r is False:
                failed.append(f"{p['n']} {lang}")
            elif r:
                passed += 1
    print(f"\n{passed} passed, {len(failed)} failed" + (f": {', '.join(failed)}" if failed else ""))
    sys.exit(1 if failed else 0)


JS_STUB = """// {n}. {t}  · review in JavaScript
// {url}
// Re-solve from scratch: don't look at Solution.java until you're done.
// Time:  O(?)   Space: O(?)

/**
 * paste the LeetCode JavaScript signature here, e.g.
 * var solve = function(nums) { };
 */
"""
PY_STUB = """# {n}. {t}  · review in Python
# {url}
# Re-solve from scratch: don't look at Solution.java until you're done.
# Time:  O(?)   Space: O(?)

class Solution:
    # paste the LeetCode Python signature here
    pass
"""


def cmd_new(args):
    if len(args) < 2 or args[1] not in ("js", "py", "java"):
        sys.exit("usage: ./run.sh new <problem-number> js|py|java")
    n, lang = int(args[0]), args[1]
    t, p, practice, _ = find(n)
    practice.mkdir(parents=True, exist_ok=True)
    url = f"https://leetcode.com/problems/{p['s']}/"
    if lang == "java":
        subprocess.run([sys.executable, str(ROOT / "scripts" / "build.py")], check=True)
        print(practice / "Solution.java")
        return
    f = practice / ("solution.js" if lang == "js" else "solution.py")
    if f.exists():
        print(f"exists: {f.relative_to(ROOT)}")
        return
    f.write_text((JS_STUB if lang == "js" else PY_STUB).format(n=n, t=p["t"], url=url), encoding="utf-8")
    print(f"created {f.relative_to(ROOT)}")


def cmd_where(args):
    t, p, practice, solved = find(int(args[0]))
    print(f"{p['n']}. {p['t']} ({t['title']})")
    print(f"  practice: {practice.relative_to(ROOT)}")
    if solved.exists():
        print(f"  solved:   {solved.relative_to(ROOT)}")


def main():
    if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help", "help"):
        print(__doc__ + "\n  test <n> [java|js|py] · test-all · new <n> js|py · where <n> · build")
        return
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == "build":
        subprocess.run([sys.executable, str(ROOT / "scripts" / "build.py")], check=True)
    elif cmd == "test":
        cmd_test(args)
    elif cmd == "test-all":
        cmd_test_all(args)
    elif cmd == "new":
        cmd_new(args)
    elif cmd == "where":
        cmd_where(args)
    else:
        sys.exit(f"unknown command {cmd}")


if __name__ == "__main__":
    main()
