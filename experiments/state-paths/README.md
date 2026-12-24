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
