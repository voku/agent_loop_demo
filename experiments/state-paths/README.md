# E6: does the rule for state paths need a wider check?

Part of the [architecture drift replay](../architecture-drift/README.md). agent-loop has a written rule
(`tools/Context/ArchitectureRules.php`, `SingleStatePathOwner`): only `ProjectLayout` may name a
path of the state folder. It was introduced on 2026-08-12 in `cb5c5e6c` with a test that names the call
sites it covers.

- `state-paths.py` lists every later addition of a quoted `.agent-loop/...` path outside `ProjectLayout`.
  `.agent-loop/init.json` is left out, because it is the fixed file that names the state folder.
- `hook-settings.php` moves the state folder and shows which `githooks.json` agent-loop then reads.

## Decision rule, written before the full run

A check for such paths in agent-loop is worth proposing if both hold:

1. At least two commits after `cb5c5e6c` added a path that was removed again as a mistake or that
   gives a wrong answer today when the state folder is moved.
2. At most as many commits added a path that is right and would need an exception.

Known before the run: four edit commands got such a path between 2026-08-22 and 2026-08-23 and lost
it in `6b4b203b`; `43424760` and `53e3776a` added one that is still there. Not known: how many other
additions there were, so how many false alarms the check would give.

## Result

Run [51481560249](https://github.com/voku/agent_loop_demo/actions/runs/51481560249) on `d35b9372`: 1,559
commits on the main line, 16 of them added such a path.

| | Commits |
| --- | --- |
| Wrong when the state folder is moved, corrected later | `7aa4bc60`, `cf8d7d5d`, `2f3d657a`, `3c38e332` (all four in `6b4b203b`), `513b03dc` |
| Wrong when the state folder is moved, still there | `43424760` (hook file), `53e3776a` (only a message) |
| Right, or only text | `35f5acd5`, `d4f58ead`, `6ce820e5`, `d81bcc2f`, `a52bfa96` |
| Moved or replaced for another reason | `f5ab4c2d`, `c2699306` |
| Open: which place is right? | `d6c30d9e`, `b17891d4` (`githooks.json`) |

The sorting was done by hand after the run. Condition 1 holds with 7 commits. Condition 2 holds only
just: 7 commits would have needed an exception. So about every second report would be a false alarm.

The part that matters on `97433d4b` is `githooks.json`. With a moved state folder, agent-loop names
`.governance/githooks.json`, but the pre-commit hook reads `.agent-loop/githooks.json` and runs no
check without saying so. That path in `GitHookConfig` is older than the rule (`2212f83c`), so a check
for additions would not have shown it. One test on this setting would.
