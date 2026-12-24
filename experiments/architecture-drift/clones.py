#!/usr/bin/env python3
"""E1: compare php.clone-cluster findings of two slop-scan checkouts.
usage: clones.py <shipped dir> <changed dir> <label>=<tree>... ; every tree is scanned with slop-scan's default settings, src/ only"""
import json, subprocess, sys, os
shipped, changed, trees = sys.argv[1], sys.argv[2], [a.split('=', 1) for a in sys.argv[3:]]
def scan(tool, tree):
    p = subprocess.run(['php', '-d', 'memory_limit=2G', os.path.join(tool, 'bin/slop-scan.php'), 'scan', os.path.join(tree, 'src'), '--rule=php.clone-cluster', '--json'], capture_output=True, text=True)
    if not p.stdout.lstrip().startswith('{'): raise SystemExit(f'scan of {tree} failed: {p.stderr[-800:]}')
    return [(tuple(sorted(e[5:] for e in f['evidence'])), [(l['path'], l['line']) for l in f['locations']]) for f in json.loads(p.stdout)['findings']]
results = {}
for label, tree in trees:
    a, b = scan(shipped, tree), scan(changed, tree); results[label] = b
    print(f'== {label}: as shipped {len(a)}, changed {len(b)}')
    for names, places in sorted(b, key=lambda x: -len(x[1])):
        print(f'   {"/".join(names)}: ' + ', '.join(f'{p}:{l}' for p, l in places[:6]) + (' …' if len(places) > 6 else '') + ('' if (names, places) not in a else '  [also as shipped]'))
if 'loop-main' in results:
    now = results['loop-main']
    for label in [l for l, _ in trees if l.startswith('loop-') and l != 'loop-main']:
        still = [g for g in results[label] if any(set(g[0]) & set(n[0]) and len({p for p, _ in g[1]} & {p for p, _ in n[1]}) >= 2 for n in now)]
        print(f'LATER {label}: {len(results[label])} groups, {len(results[label]) - len(still)} no longer copies on main, {len(still)} still there')
        fam = [g for g in results[label] if any('Removal' in p for p, _ in g[1])]
        print(f'REMOVAL FAMILY {label}: {len(fam)} group(s)')
