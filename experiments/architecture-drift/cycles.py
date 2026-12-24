#!/usr/bin/env python3
"""E2: largest cycle of classes per merge, from the output of class-references.php.
usage: cycles.py <repo> <ref> <growth that counts as an alarm> <refs file>..."""
import json, subprocess, sys, collections, datetime
repo, ref, limit, files = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4:]
git = lambda *a: subprocess.run(['git', '-C', repo, *a], capture_output=True, text=True, check=True).stdout
blobs = {}
for name in files:
    for line in open(name):
        blob, classes = json.loads(line)
        blobs[blob] = classes if isinstance(classes, dict) else {}

def graph(commit):
    refs = {}
    for line in git('ls-tree', '-r', commit, 'src').splitlines():
        meta, path = line.split('\t')
        if path.endswith('.php'):
            for name, (used, _lines) in blobs.get(meta.split()[2], {}).items():
                refs[name] = used
    return {name: {u for u in used if u in refs and u != name} for name, used in refs.items()}

def largest_cycle(g):
    order, seen = [], set()
    for start in g:
        if start in seen: continue
        stack = [(start, iter(g[start]))]; seen.add(start)
        while stack:
            v, it = stack[-1]
            for w in it:
                if w not in seen: seen.add(w); stack.append((w, iter(g[w]))); break
            else: stack.pop(); order.append(v)
    back = collections.defaultdict(set)
    for v in g:
        for w in g[v]: back[w].add(v)
    seen, best = set(), set()
    for start in reversed(order):
        if start in seen: continue
        part, todo = set(), [start]; seen.add(start)
        while todo:
            v = todo.pop(); part.add(v)
            for w in back[v]:
                if w not in seen: seen.add(w); todo.append(w)
        if len(part) > len(best): best = part
    return best

commits = [l.split('|', 2) for l in reversed(git('log', '--first-parent', '--format=%H|%ad|%s', '--date=short', ref).splitlines())]
history, alarms, previous, before = [], [], None, None
for sha, day, subject in commits:
    g = graph(sha); history.append(g); cycle = largest_cycle(g); size = len(cycle)
    if previous is not None and size - previous >= limit:
        cause = None
        for a in cycle:
            for b in g[a] & cycle:
                if b in before.get(a, set()): continue
                rest = {k: (v - {b} if k == a else v) for k, v in g.items()}
                n = len(largest_cycle(rest))
                if n < size and (cause is None or n < cause[0]): cause = (n, a, b)
        alarms.append((len(history) - 1, sha, day, previous, size, len(g), cause, subject))
    previous, before = max(size, 1), g
last = datetime.date.fromisoformat(commits[-1][1]); judged = undone = 0
print(f'{repo.split("/")[-1]}: {len(commits)} commits on {ref}, largest cycle now {len(largest_cycle(history[-1]))} of {len(history[-1])} classes, {len(alarms)} alarm(s)')
for i, sha, day, a, b, total, cause, subject in alarms:
    state = 'no single new reference explains it'
    if cause:
        gone = next((commits[j] for j in range(i + 1, len(commits)) if cause[2] not in history[j].get(cause[1], set())), None)
        state = f'{cause[1]} -> {cause[2]} (without it: {cause[0]}); ' + (f'gone in {gone[0][:9]} {gone[1]}' if gone else 'still there')
    old = (last - datetime.date.fromisoformat(day)).days >= 14
    if old: judged += 1; undone += bool(cause and gone)
    print(f'  {day} {sha[:9]} {a} -> {b} of {total}{"" if old else " (too young to judge)"}: {state} | {subject[:80]}')
print(f'  JUDGED {judged} UNDONE {undone}')
