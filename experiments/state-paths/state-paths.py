#!/usr/bin/env python3
"""Lists every later addition of a quoted `.agent-loop/...` path outside ProjectLayout.

Usage: state-paths.py REPO FROM TO
`.agent-loop/init.json` is left out: it is the fixed entry point that names the state folder.
"""
import re
import subprocess
import sys

repo, start, end = sys.argv[1:4]
QUOTED = re.compile(r"""(['"])((?:(?!\1).)*?/?\.agent-loop/[^'"]*)\1""")


def git(*args):
    return subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True, errors="replace", check=True).stdout


def paths(line):
    text = line.lstrip()
    if text.startswith(("*", "//", "/*", "#")):
        return []
    return [m.group(2) for m in QUOTED.finditer(line) if ".agent-loop/init.json" not in m.group(2)]


present = {}
for ref in (end,):
    for row in git("grep", "-n", "-F", ".agent-loop/", ref, "--", "src").splitlines():
        _, name, _, line = row.split(":", 3)
        if not name.endswith("ProjectLayout.php"):
            present.setdefault(name, set()).update(paths(line))

total = alarms = gone = 0
for commit in git("rev-list", "--first-parent", "--reverse", f"{start}..{end}").split():
    total += 1
    diff = git("diff", "--no-color", "-U0", "-M", f"{commit}^1", commit, "-G", r"\.agent-loop/", "--", "src")
    name, added, removed = "", [], set()
    for line in diff.splitlines():
        if line.startswith("+++ "):
            name = line[6:]
        elif line.startswith("+") and not name.endswith("ProjectLayout.php"):
            added += [(name, p) for p in paths(line[1:])]
        elif line.startswith("-") and not line.startswith("--- "):
            removed.update(paths(line[1:]))
    new = sorted({(n, p) for n, p in added if p not in removed})
    if not new:
        continue
    alarms += 1
    print(git("show", "-s", "--format=%h %ad %s", "--date=short", commit).strip()[:140])
    for n, p in new:
        still = p in present.get(n, set())
        gone += not still
        print(f"    {'still there' if still else 'gone      '}  {n}: {p}")
print(f"{total} commits on the main line, {alarms} with a new path, {gone} of the added paths gone again")
