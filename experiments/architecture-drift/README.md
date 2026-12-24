# Replay: does architecture get worse while every single change is fine?

Deterministic checks run against pinned commits of public `voku/*` repositories. No coding agent
runs here, nothing is written to those repositories, and there is no score.

The rules below were committed before the first run in GitHub Actions. What was already known then
is stated for each experiment.

| | Question | Compared |
| --- | --- | --- |
| E1 | Does the copy check that agent-loop already runs (`php.clone-cluster` in slop-scan) see three copies of the same 364-line class? | slop-scan as shipped, and with [one condition changed](slop-scan-clone-cluster.patch) |
| E2 | Would a check on growing class cycles point at something that is later undone? | the history of eight packages and two independent libraries |
| E3 | Does one shared table of states find the mismatches that reviews found one at a time? | agent-loop before and after issue 1482 |
| E4 | Did the two copies of `RedactionGuard` ever answer differently in released versions? | all releases of agent-learning and agent-recall-compiler |
| E5 | Do two old changes that were fine on their own break something together? | portable-utf8 and Arrayy, before and after |

## Decision rules

**E1.** The changed condition: an identical body counts as a copy even inside one namespace when it
has 10 or more lines in 3 or more files, or 20 or more lines in 2 files. It is worth proposing only
if all four hold:

1. slop-scan as shipped does not report the removal family at `3c38e332` and `23b1230f~1`;
2. the changed one does, and no longer at `23b1230f` (the consolidation);
3. at least half of the groups it reports in agent-loop at `3c38e332` and `23b1230f~1` are no longer copies on `97433d4b`;
4. it reports at most 10 groups in any of the ten repositories today.

*Known before:* the copies existed, slop-scan was green, and its source skips copies that share a
namespace. My own count of repeated bodies in agent-loop was 47 to 51 before the consolidation and
28 today. The changed rule had only run on a made-up example.

**E2.** An alarm is a merge that makes the largest cycle of classes grow by 5 or more. Enforcing it
is worth proposing only if, over all repositories, at least half of the alarms older than 14 days
were later undone (the reference that caused the growth is gone). Otherwise: no check.

*Known before:* agent-loop since 2026-11-10, where 137 of 418 classes are in one cycle. Everything
else is new.

**E3.** A shared table is enough, and no architecture check is needed for this kind of problem, if
the table passes on `ebd4f985` and at least one *assertion* fails with the source of `32eaf140`.
Errors do not count: one command changed its arguments in between.

*Known before:* this already ran locally: 66 of 66 pass, then 3 failed assertions and 12 errors. The
run here is a reproduction.

**E4.** If a pair of versions that was current at the same time ever answers differently, one of the
two copies needs a test against the other. If not, the copies only cost double work.

*Known before:* the two copies on `main` are the same apart from names.

**E5.** Reproduction of results from the history of both libraries. It decides nothing.

*Known before:* the outcomes, from a local run.

## Results

First run: [51479570922](https://github.com/voku/agent_loop_demo/actions/runs/51479570922) on `864bc9a6`.

| | Result | By the rule |
| --- | --- | --- |
| E1 | slop-scan as shipped does not report the removal family. The changed one does not either. Of the 2 groups it reports in agent-loop before the consolidation, both are still there. | conditions 2 and 3 fail: **the change is not worth proposing** |
| E2 | 6 alarms, all in agent-loop. 4 are old enough to judge, none was undone. No alarm in the other nine repositories. | **no check** |
| E3 | `ebd4f985`: 66 of 66 pass. Source of `32eaf140`: 3 failed assertions, 12 errors. | **the table is enough** |
| E4 | 250 releases, 4 different pairs of guards. One pair (agent-learning 0.27.1 with agent-recall-compiler 0.31.4) answers 8 of 40 values differently. | **one copy needs a test against the other** |
| E5 | portable-utf8 gave wrong results with the setting until `41f2c832`. Arrayy lost other data in `remove()` until `5eb8ea37`. | decides nothing |

A second run, [51480433294](https://github.com/voku/agent_loop_demo/actions/runs/51480433294) on `01a46dd5`,
gave the same numbers, with the corrected start version in E5. The sixth question, about paths of the
state folder, is in [`../state-paths`](../state-paths/README.md), with its own run and result.

Notes:

- **E1:** the copies differ in type names and messages. After replacing the family name, the method and
  the property applier do not differ in a single line of 384, and the constant applier differs in 56.
  A check for identical bodies cannot see that. A search for near copies was already tried and
  rejected in slop-scan (`docs/experiments/near-copy-drift.md`).
- **E2:** in both runs the job for agent-recall-compiler got a runner, but none of its steps had
  started when this was written. Its result here is from the same script run elsewhere.
- **E4:** agent-learning 0.27.2 followed 5 seconds after agent-recall-compiler 0.31.4. Composer still
  allows the pair that disagrees.
- **E5, corrected after the first run:** `bcaba929~1` was a state inside pull request 249, not the
  version before it. The second run starts at `66202ae`, the `master` before that merge.
