# Agent Loop (`voku/agent-loop`)

[![Build Status](https://github.com/voku/agent-loop/actions/workflows/ci.yml/badge.svg)](https://github.com/voku/agent-loop/actions)
[![Latest Stable Version](https://poser.pugx.org/voku/agent-loop/v/stable)](https://packagist.org/packages/voku/agent-loop)
[![Total Downloads](https://poser.pugx.org/voku/agent-loop/downloads)](https://packagist.org/packages/voku/agent-loop)
[![Monthly Downloads](https://poser.pugx.org/voku/agent-loop/d/monthly)](https://packagist.org/packages/voku/agent-loop)
[![License](https://poser.pugx.org/voku/agent-loop/license)](https://packagist.org/packages/voku/agent-loop)

**Keep coding-agent work moving without losing the task, guessing what comes next, or calling something done without evidence.**

`agent-loop` is a local-first PHP workflow kernel for coding agents. It gives agents and developers a shared, checkable way to run tasks: what to do, what may be touched, what evidence proves it, and how lessons learned from one task improve future tasks.

---

## The Core Philosophy: Why a Governed Workflow?

Agent Loop puts the principles of the [Codelight Manifesto](https://gist.github.com/voku/40d89d49259eaa598a903fcfeb615b9b) into practice.

The Codelight Manifesto treats software engineering as an evidence-driven, continuously learning process in which humans and AI agents collaborate under incomplete knowledge. Autonomy comes from clear objectives, verifiable evidence, and explicit decision boundaries, rather than blind trust or ever-growing sets of rules. The goal is not to eliminate mistakes entirely, but to make them detectable, understandable, recoverable, and less likely to recur through structural improvements.

### 1. Workflow Tokens Buy Handover Resilience
Running a governed workflow uses slightly more tokens upfront than throwing raw prompts into a chat. In return, **the task survives the chat**.
* If an agent context window runs out, the model hallucinates, or the session dies, the work is never lost.
* You can **hand over the task** seamlessly: start in Claude Code, hand off to OpenAI Codex, have GitHub Copilot inspect it, or let a human engineer pick up exactly where the agent stopped.
* The state, approved scope boundary, and validation evidence live as versioned artifacts in your Git repository—not inside volatile LLM conversational memory.

### 2. Multi-Agent Collaboration on Kanban Tasks
Different coding agents can work on the **same project at the same time on different Kanban tasks**.
* `agent-kanban` stores task items as Git-native Markdown files (`docs/kanban/*.md`) with deterministic revision hashes.
* Agent A can tackle a refactoring card while Agent B works on a bugfix card.
* Because boundaries and scope whitelists are enforced per task, agents do not step on each other's toes or pollute each other's context.

### 3. Findings → Learnings: Project Intelligence Without Paperwork
A run creates learning evidence **only when something notable actually happened**.
* Recall selections are machine facts; usefulness outcomes are recorded only when guidance was actually judged.
* A run with no reusable lesson can close with an explicit `no_durable_learning` decision and no explanatory essay.
* A **Finding** is created only when there is actual finding evidence; quiet runs do not manufacture telemetry.
* Repeated evidence can synthesize into reviewable **proposals**, and a human owner decides whether anything becomes durable guidance.

### 4. Deterministic Checks Reduce Tokens Over Time
When a project learning is approved, we don't dump another 500 words into a bloated system prompt or `MEMORY.md` landfill. Instead, we codify it into a **deterministic check**:
* A custom PHPStan rule
* A `php-cs-fixer` configuration
* A targeted unit/regression test
* A Git pre-commit or CI check

**Deterministic checks cost 0 LLM prompt tokens.** Over time, system prompts shrink, models receive sharper and smaller context, and the token cost per task decreases while repository quality increases deterministically.

---

## How It Works

Most coding-agent setups fail in one of two ways:
1. They stuff rules into giant prose prompts and hope the model remembers them.
2. They let the model mark its own homework ("*I ran the tests and everything is green!*").

`agent-loop` replaces both with two simple commands that run inside your project:

```bash
vendor/bin/agent-loop enter <task-id>
vendor/bin/agent-loop finish <task-id>
```

```text
You have work to do
       │
       ▼
┌──────────────┐
│  Agent Loop  │ ◄─── task, rules, boundaries, and evidence live here
└──────┬───────┘
       │  enter: here is the task, the scope, and the exact next step
       ▼
┌──────────────┐
│ Coding agent │ ◄─── works only inside the approved boundary
└──────┬───────┘
       │  finish: prove the work with tests and git status
       ▼
┌──────────────┐      not done yet
│  Agent Loop  │ ──────────────────────► tells the agent what to fix
└──────┬───────┘
       │  done
       ▼
Keep useful lessons ──► deterministic checks ──► faster, cheaper future runs
```

---

## Without It vs. With Agent Loop

| Without Agent Loop | With Agent Loop |
| :--- | :--- |
| **Lost context:** Close the chat window and the task state disappears. | **Durable tasks:** Tasks live in Git-backed Markdown (`agent-kanban`). Close the window, pick it up tomorrow, or hand off to another agent. |
| **Context landfill:** Every rule, lesson, and historical quirk gets dumped into one massive prompt. | **Bounded context:** `agent-recall-compiler` extracts only the code symbols and approved rules needed for this specific task. |
| **Self-certified completion:** The agent says "All tests pass!" and you have to take its word for it. | **Owner-backed evidence:** `agent-session` captures test output, exit codes, and Git working-tree status. No proof = not done. |
| **Runaway edits:** The agent decides to "clean up" five unrelated files while fixing a typo. | **Contract boundaries:** Edits are restricted to an approved file whitelist. Unauthorized file touches fail closed. |
| **Ephemeral mistakes:** The agent makes the same mistake next week in a fresh session. | **Compounding learnings:** Findings promote to approved rules, which turn into deterministic CI checks that reduce token usage over time. |
| **Single-agent bottleneck:** Only one conversation can touch the codebase safely. | **Multi-agent concurrency:** Multiple agents work concurrently on different Kanban cards without cross-session pollution. |

---

## What Makes It Different

1. **The task survives the chat.** Chat sessions are temporary; tasks are not. `agent-loop` keeps the task, its scope, and its progress in the repository so any agent (or human) can pick it up.
2. **Multi-agent Kanban concurrency.** Different agents can work on the same project simultaneously, each assigned to a separate card on the Git-native board.
3. **The agent gets less context, but better context.** Instead of feeding the model the whole repository or an endless memory log, `agent-map` and `agent-recall-compiler` select only the symbols and rules relevant to the task at hand.
4. **Evidence beats confidence.** A model saying "done" is not evidence. `agent-loop` checks recorded command runs, exit codes, and git diffs before allowing a task to finish.
5. **Useful experience improves later work without inventing it.** Real findings can become precedent and, after review, durable rules. Runs with nothing reusable stay quiet instead of padding history with synthetic observations.
6. **Deterministic checks reduce tokens over time.** Approved learnings are translated into PHPStan rules, linters, and tests. Mechanical checks run for free, keeping prompt tokens low and quality reproducible.
7. **Engineering judgment stays engineering judgment.** Humans approve Contracts, policy waivers and durable rules. Only eligible, explicitly opted-in focused test scope additions can carry an existing approval. The kernel enforces the boundaries; the agent does the coding; you remain in control.

---

## Verified Release Highlights (29 November 2026)

This is a dated snapshot of released core functionality, not a second lifecycle specification. See the [0.21.3 tagged changelog](https://github.com/voku/agent-loop/blob/0.21.3/CHANGELOG.md) for the source and the [current changelog](https://github.com/voku/agent-loop/blob/main/CHANGELOG.md) for later changes.

| Tagged version | Verified change | Important boundary |
| --- | --- | --- |
| `0.20.112–0.21.2` | Human rejection stops autonomous re-planning; a rejected Contract can be explicitly retired | Re-planning needs a named human decision for the rejected revision and new approval |
| `0.20.112–0.21.3` | Opt-in focused test scope additions can carry existing approval | Only committed globs and eligible Run lifecycles qualify; no general scope delegation |
| `0.20.113–0.21.3` | Verify and finish can reuse matching validation evidence | Unknown or changed identity falls back to execution; reused evidence is not a fresh test run |
| `0.21.3` | Completed Runs remain frozen at their recorded closure | An amendment requires a new approved Contract revision and Run |
| `0.21.2` | Claude SessionStart and SubagentStart context consumption verified for 2.1.287 | Other versions remain degraded; runtime enforcement is not claimed |
| `0.21.3` | Complete installed-Composer first-task walkthrough | The documented consumer observation used 0.20.112; follow the actual next action |

The [first governed task guide](https://github.com/voku/agent-loop/blob/main/docs/quick-start.md) documents the observed `EMAIL-1` run in a clean consumer checkout. The earlier [2 November snapshot](https://github.com/voku/agent-loop/blob/0.20.80/CHANGELOG.md) remains historical evidence.

**Evidence is not interchangeable:** reused validation, executed validation, disposable probes, maintained regression tests and independent reviews have different meanings. No cross-version Runner/UI compatibility or universal runtime or token savings are implied by this core release snapshot.

---

## What Agent Loop Does NOT Do

To maintain architectural integrity, `agent-loop` explicitly avoids doing things that belong elsewhere:

* **It does not call LLM APIs by itself.** Your coding host (Claude Code, Cursor, Copilot, Codex, etc.) handles model calls. `agent-loop` provides the workflow harness and guardrails.
* **It does not auto-commit or push without approval.** Git commits and pushes remain under human control or explicit host delegation.
* **It does not invent human approval.** Policy waivers, durable guidance promotions and ordinary scope changes require explicit human authority. Eligible focused test additions may carry an existing approval under the committed project policy.
* **It does not replace project-native tools.** It does not reinvent PHPUnit, Pest, PHPStan, or PHP-CS-Fixer; it invokes them and checks their exit codes and evidence.
* **It does not create a prompt landfill.** It rejects the `MEMORY.md` pattern where unverified notes pile up unchecked.
* **It is not vendor-locked.** It projects assets for Codex, Claude Code, OpenCode, Copilot, Gemini CLI, Antigravity, and Cursor. Cursor auto-detection and live runtime enforcement remain unverified; use explicit host selection.

---

## CLI Overview

### The Two Canonical Front Doors

For 90% of your daily workflow, you or your agent only need these two commands:

```bash
# 1. Enter the task: returns the current state and canonical next action
vendor/bin/agent-loop enter <task-id> --format=json

# 2. Finish the task: reconciles test evidence, git status, and quality gates
vendor/bin/agent-loop finish <task-id> --format=json
```

### Specialist Front Doors & Diagnostic Commands

When specialized or recovery workflows are needed (run `vendor/bin/agent-loop help` for the full catalog):

| Command | Purpose |
| :--- | :--- |
| `vendor/bin/agent-loop quick [TASK-ID] "<goal>" --file=<path>` | Fast path for a bounded surgical change to up to 2 files. |
| `vendor/bin/agent-loop repair <task-id> [--max-attempts=2]` | Inspect the latest validation failure and project a bounded repair instruction. |
| `vendor/bin/agent-loop pipeline <status\|stage\|run\|submit> <task-id>` | Drive the stages of a governed Run's execution profile. |
| `vendor/bin/agent-loop workflow plan <task-id> --by <actor> --file <f> ...` | Propose a Contract revision with mutation scope and validation plan. |
| `vendor/bin/agent-loop workflow approve <task-id> --revision <n> --by <human>` | Record a human approval of that exact Contract revision. |
| `vendor/bin/agent-loop workflow status <task-id> --format=json` | Read-only lifecycle state of a task. |
| `vendor/bin/agent-loop edit CLASS::METHOD -- '<instruction>'` | Symbol-scoped edit bundle built from map and Recall. |
| `vendor/bin/agent-loop board <command>` | Inspect and change Git-native task cards (`board help`). |
| `vendor/bin/agent-loop learn <command>` | Findings, proposals and durable guidance (`learn help`). |
| `vendor/bin/agent-loop setup host-status --format=json` | Host readiness with the next setup action to take. |

---

## The Toolchain

`agent-loop` composes focused, single-responsibility packages. Each one can be used on its own:

| Package | Owns |
| :--- | :--- |
| [**`voku/agent-loop`**](https://github.com/voku/agent-loop) | Task Contracts, lifecycle, next actions, validation and review gates |
| [`voku/agent-kanban`](https://github.com/voku/agent-kanban) | Git-native Markdown board and card semantics |
| [`voku/agent-session`](https://github.com/voku/agent-session) | Per-task working memory, decisions and checkpoints |
| [`voku/agent-map`](https://github.com/voku/agent-map) | Read-only repository symbol maps and typed edit plans |
| [`voku/agent-edit`](https://github.com/voku/agent-edit) | Transactional, verified application of edit plans |
| [`voku/agent-graph`](https://github.com/voku/agent-graph) | Deterministic SQLite graph index and runtime |
| [`voku/agent-recall-compiler`](https://github.com/voku/agent-recall-compiler) | Bounded task context (Recall) and prompt recipes |
| [`voku/agent-learning`](https://github.com/voku/agent-learning) | Reviewable findings, proposals and durable guidance |
| [`voku/agent-skills`](https://github.com/voku/agent-skills) | Portable engineering skills for coding agents |
| [`voku/agent-ui`](https://github.com/voku/agent-ui) | Local server-rendered control plane for humans |
| [`voku/agent-decision`](https://github.com/voku/agent-decision) | Experimental bounded, advisory-only decision helper |
| [`voku/agent-dotfiles`](https://github.com/voku/agent-dotfiles) | Shell dotfiles for non-interactive agent shells |

Works with the toolchain and on its own:

| Package | Does |
| :--- | :--- |
| [`voku/phpstan-agent-format`](https://github.com/voku/phpstan-agent-format) | PHPStan error formatter for coding-agent repair loops |
| [`voku/itp-context`](https://github.com/voku/itp-context) | Architecture context attributes and enum rules for PHP projects |

`voku/agent-loop-runner` is an optional execution plane that consumes Loop authority; Loop never depends on it.

---

## Supported Coding Hosts

`agent-loop` projects managed instructions, skills, and settings for the major coding-agent platforms:

```bash
# Install managed assets for all supported hosts
vendor/bin/agent-loop setup install-assets --agent=all
```

* **Codex** (`AGENTS.md`, `.agent-loop/codex/`)
* **Claude Code** (`CLAUDE.md`, `.claude/skills/`)
* **OpenCode** (`OPENCODE.md`, `.opencode/`)
* **GitHub Copilot** (`.github/copilot-instructions.md`)
* **Gemini CLI** (`GEMINI.md`)
* **Antigravity** (`.agent/skills/`)

---

## Requirements & Installation

* **PHP 8.3** or higher
* **Composer**
* **Git** repository

Install as a development dependency:

```bash
composer require --dev voku/agent-loop
```

Start the tutorial path used by the landing page:

```bash
vendor/bin/agent-loop setup scaffold --demo --agent=codex
vendor/bin/agent-loop setup host-status --agent=codex --format=json
# Follow the reported setup actions, commit the scaffold, and start a fresh host session.
vendor/bin/agent-loop enter DEMO-1 --format=json
```

Replace `codex` with the coding host you actually use. Asset projection does not prove runtime consumption. Then follow the returned
`next_action_kind` and `next_action`; do not insert a separate phase checklist.
The executable tutorial source of truth is
[`voku/agent-loop/docs/quick-start.md`](https://github.com/voku/agent-loop/blob/main/docs/quick-start.md),
which walks one observed run (`EMAIL-1`) from `composer require` to a complete governed Run.

---

## Marketing & Documentation App

This repository contains the Vite + React landing page and architecture deep dive:

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore:
* **4-step everyday workflow**: `enter` → canonical next action → normal implementation → `finish`.
* **Sparse close-out model**: machine facts stay automatic while qualitative outcomes are recorded only when actually judged.
* **3-part architecture deep dive**: understand the lifecycle, package ownership boundaries, and sparse learning model without reproducing internal workflow phases.
* **One observed run**: the `EMAIL-1` walkthrough condensed into a table of steps, exit codes and returned next actions.
* **Documentation by question**: links into `voku/agent-loop/docs/` (quick start, lifecycle, human authority, agent field guide, non-PHP projects, index).
* **The toolchain**: every package, what it owns, one guarantee from its README, and a link to it.
* **Release highlights with sources**: review dated, tagged changes without inferring optional Runner/UI compatibility from the core tag.
* **Evidence Lab**: understand when to discard an implementation probe or promote a verified invariant into a regression test.

---

## Quality Checks

Run before committing or submitting a pull request:

```bash
npm run lint
npm run build
```

## License

The [agent-loop PHP package](https://github.com/voku/agent-loop) is licensed under the [MIT License](https://github.com/voku/agent-loop/blob/main/LICENSE). This demo repository does not contain a separate license declaration.
