import { DecisionHistoryDemo } from "./DecisionHistoryDemo";
import React, { useState } from "react";
import {
  Check,
  Copy,
  Terminal,
  Code2,
  Rocket,
  ArrowRight,
  ExternalLink,
  Play,
  RotateCw,
  Sparkles,
  Workflow,
  Users,
  FileCheck,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { AgentLoopMark } from "./AgentLoopLogo";
import { DeepDiveChapters } from "./DeepDiveChapters";
import { ObservedRunSection } from "./ObservedRunSection";
import { ToolchainSection } from "./ToolchainSection";
import { DocsSection } from "./DocsSection";
import { CODELIGHT_MANIFESTO_URL, CodelightPhilosophy } from "./CodelightPhilosophy";

export function PromoOverviewPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "deepdive">("overview");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const terminalCommands = [
    "composer require --dev voku/agent-loop",
    "vendor/bin/agent-loop setup scaffold --demo --agent=codex",
    "vendor/bin/agent-loop setup host-status --agent=codex --format=json",
    "# Follow setup actions and commit the scaffold before entering the task",
    "# Start a fresh Codex session (or restart if already running)",
    "vendor/bin/agent-loop enter DEMO-1 --format=json"
  ];

  const handleCopyCommand = (cmd: string, idx: number) => {
    navigator.clipboard.writeText(cmd);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyAll = () => {
    navigator.clipboard.writeText(terminalCommands.join("\n"));
    setCopiedIndex(99);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const scrollToWorkflow = () => {
    document.getElementById("workflow-walkthrough")?.scrollIntoView({ behavior: "smooth" });
  };

  const workflowSteps = [
    {
      step: 1,
      title: "Enter the task",
      command: "agent-loop enter <task> --format=json",
      description: "Start or resume through the lifecycle front door. Read next_action_kind and next_action."
    },
    {
      step: 2,
      title: "Follow the canonical next action",
      command: "command · command_template · host_work · decision_required · none",
      description: "Run commands, fill model-owned templates from evidence, and show the exact decision subject only for decision_required."
    },
    {
      step: 3,
      title: "Do normal engineering work",
      command: "editor · tests · PHPStan · Git · repository tools",
      description: "When host work is authorized, change the code inside the approved boundary using normal tools."
    },
    {
      step: 4,
      title: "Finish and reconcile",
      command: "agent-loop finish <task> --format=json",
      description: "Reconcile evidence. If another action is returned, follow it; stop only when the lifecycle reports none / complete."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-blue-600 selection:text-white flex flex-col font-sans">
      
      {/* ========================================================================= */}
      {/* CLEAN TOP NAVBAR                                                          */}
      {/* ========================================================================= */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a
            href={import.meta.env.BASE_URL}
            aria-label="Back to the agent-loop overview"
            className="flex shrink-0 items-center gap-2 sm:gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            <AgentLoopMark className="w-8 h-4 sm:w-10 sm:h-5 text-blue-600" idPrefix="promo-nav-logo" />
            <div>
              <span className="font-mono text-base sm:text-lg font-black tracking-tight text-slate-950 flex items-center gap-2">
                <span>agent-loop</span>
              </span>
              <span className="text-[11px] text-slate-500 font-medium hidden lg:block">
                Deterministic Workflows for Coding Agents
              </span>
            </div>
          </a>

          {/* Navigation Links & Action */}
          <div className="flex items-center gap-1 sm:gap-3">
            <button
              onClick={() => {
                setActiveTab("overview");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`px-2 sm:px-3 py-1.5 text-xs font-mono font-bold rounded-lg transition-colors cursor-pointer hidden lg:flex items-center gap-1.5 ${
                activeTab === "overview"
                  ? "bg-slate-100 text-blue-600"
                  : "text-slate-700 hover:text-blue-600 hover:bg-slate-100"
              }`}
            >
              <span>Overview</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("overview");
                setTimeout(() => {
                  const el = document.getElementById("workflow-walkthrough");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 50);
              }}
              className="px-2 sm:px-3 py-1.5 text-xs font-mono font-bold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer hidden sm:flex items-center gap-1.5"
            >
              <RotateCw className="w-3.5 h-3.5 text-blue-600" />
              <span><span className="hidden sm:inline">4-Step </span>Workflow</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("deepdive");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`px-2 sm:px-3 py-1.5 text-xs font-mono font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === "deepdive"
                  ? "bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs"
                  : "text-slate-700 hover:text-blue-600 hover:bg-slate-100"
              }`}
            >
              <Workflow className="hidden sm:block w-3.5 h-3.5 text-blue-600" />
              <span className="whitespace-nowrap">Deep Dive</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("overview");
                setTimeout(() => {
                  const el = document.getElementById("quickstart-cli");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 50);
              }}
              className="px-2 sm:px-3 py-1.5 text-xs font-mono font-bold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer hidden lg:flex items-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5 text-slate-600" />
              <span>Quickstart</span>
            </button>

            <a
              href="https://github.com/voku/agent-loop"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 sm:px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-cyan-300 hidden sm:block" />
            </a>
          </div>
        </div>
      </nav>

      {/* ========================================================================= */}
      {/* MAIN CONTAINER                                                            */}
      {/* ========================================================================= */}
      <main className="max-w-[1360px] mx-auto p-4 sm:p-6 lg:p-8 space-y-8 flex-1 w-full">
        {activeTab === "deepdive" ? (
          <DeepDiveChapters onBackToOverview={() => setActiveTab("overview")} />
        ) : (
          <>
            {/* ======================================================================= */}
            {/* THE PROMO POSTER (PIXEL-PERFECT FROM USER SPEC & IMAGE)                 */}
            {/* ======================================================================= */}
            <div className="bg-white border border-slate-200/90 rounded-3xl shadow-xl p-5 sm:p-7 lg:p-9 space-y-8">
          
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
            <div className="space-y-5 min-w-0">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">A workflow for coding agents</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-slate-950">
                Same agent.<br /><span className="text-blue-700">Verifiable work.</span>
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-slate-700 leading-relaxed">
                Keep your coding agent. Give its work an approved scope, a durable task, and evidence you can inspect.
              </p>
              <p className="font-handwriting text-[1.8rem] leading-tight font-bold text-blue-800">
                Same agent. More progress. That sticks.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a href="https://github.com/voku/agent-loop/blob/main/docs/quick-start.md" className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-white font-semibold hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
                  Start your first governed task
                </a>
                <a href="#observed-run" className="text-sm font-semibold text-blue-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Explore a real run</a>
              </div>
              <p className="text-sm text-slate-600">Local-first · PHP 8.3+ · Composer · <a href="https://github.com/voku/agent-loop/blob/main/CHANGELOG.md" className="text-blue-700 underline underline-offset-2">Current changelog</a></p>
            </div>

            <section aria-labelledby="difference-title" className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
              <h2 id="difference-title" className="text-lg font-bold text-slate-950">What changes?</h2>
              <div className="mt-3 divide-y divide-blue-100">
                {[
                  ["Lost chat context", "Durable task and decisions"],
                  ["Guessed scope", "Human-approved Contract"],
                  ["Self-reported success", "Validation and review evidence"]
                ].map(([before, after]) => (
                  <div key={before} className="grid grid-cols-2 gap-3 py-3 text-sm sm:text-base">
                    <span className="text-slate-600">{before}</span>
                    <span className="font-semibold text-blue-900">{after}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section aria-labelledby="control-flow-title" className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="control-flow-title" className="text-xl font-bold text-slate-950">How the work stays accountable</h2>
              <a href="#workflow-walkthrough" className="text-sm font-semibold text-blue-700 underline underline-offset-4">See the workflow</a>
            </div>
            <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { title: "Human", detail: "Approves the scope", icon: Users },
                { title: "Contract", detail: "Records the boundary", icon: FileCheck },
                { title: "Coding host", detail: "Works within scope", icon: Code2 },
                { title: "Validation & review", detail: "Produce evidence", icon: ShieldCheck },
                { title: "Finish", detail: "Reconciles the run", icon: CheckCircle2 }
              ].map(({ title, detail, icon: Icon }) => (
                <li key={title} className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-slate-900">{title}</span>
                    <span className="block text-sm text-slate-600 mt-1">{detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">When work remains, follow the returned next action. These checks do not prove all code correct or universally sandbox external hosts.</p>
          </section>

          <CodelightPhilosophy />

          {/* RELEASE NOTES WITH EXPLICIT REVIEW DATE */}
          <section aria-labelledby="release-highlights" className="bg-[#eef6ff] border border-blue-200/80 rounded-3xl p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="max-w-2xl">
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-700">
                  Source-linked release highlights · 29 Nov 2026
                </div>
                <h3 id="release-highlights" className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 mt-1">
                  Reuse evidence, preserve authority, finish once.
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Checked against the tagged 0.21.3 changelog. This is a dated core snapshot,
                  not a claim about every host, optional consumer or open pull request.
                </p>
              </div>
              <a
                href="https://github.com/voku/agent-loop/blob/0.21.3/CHANGELOG.md"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-3 py-2 bg-white border border-blue-300 rounded-lg text-xs font-mono font-bold text-blue-800 hover:bg-blue-50 transition-colors"
              >
                <span>Read changelog</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
              <div className="bg-white border border-blue-200 rounded-2xl p-3.5">
                <div className="font-mono text-xs font-black text-blue-700">0.21.2 · Validation</div>
                <div className="font-bold text-slate-900 text-sm mt-1">Reuse matching validation evidence</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">Verify and finish can reuse an identical eligible pass. Changed or unknown identity executes again.</p>
              </div>
              <div className="bg-white border border-blue-200 rounded-2xl p-3.5">
                <div className="font-mono text-xs font-black text-blue-700">0.20.112–0.21.2 · Authority</div>
                <div className="font-bold text-slate-900 text-sm mt-1">Rejection really stops work</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">A named human must decide to re-plan or retire a rejected Contract. Ordinary approval is still required for a new revision.</p>
              </div>
              <div className="bg-white border border-blue-200 rounded-2xl p-3.5">
                <div className="font-mono text-xs font-black text-blue-700">0.21.3 · Lifecycle</div>
                <div className="font-bold text-slate-900 text-sm mt-1">Completed Runs stay complete</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">Later edits do not reopen a closed Run. An amendment needs a new approved revision and Run.</p>
              </div>
              <div className="bg-white border border-blue-200 rounded-2xl p-3.5">
                <div className="font-mono text-xs font-black text-blue-700">0.21.3 · Consumer onboarding</div>
                <div className="font-bold text-slate-900 text-sm mt-1">One installed-Composer walkthrough</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">The guide records an observed 0.20.112 consumer Run. Your actual next_action remains authoritative.</p>
              </div>
            </div>
          </section>

          {/* BOTTOM BANNER: TRY ONE GOVERNED TASK */}
          <div id="quickstart-cli" className="bg-[#f8fafc] border border-slate-200 rounded-3xl p-5 sm:p-7 lg:p-8 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Left info & Launch button */}
            <div className="space-y-4 max-w-xl text-left w-full">
              <div className="flex items-center gap-3">
                <Rocket className="w-8 h-8 sm:w-10 sm:h-10 text-[#2563eb] shrink-0" />
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                  Try one governed task
                </h3>
              </div>
              <div className="space-y-1 text-sm sm:text-base text-slate-600 font-normal">
                <p>No platform migration. No new coding agent.</p>
                <p>Start in an existing Composer repository.</p>
                <p className="text-xs">
                  Synced with{" "}
                  <a
                    href="https://github.com/voku/agent-loop/blob/main/docs/quick-start.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-bold text-blue-700 hover:text-blue-900 underline underline-offset-2"
                  >
                    agent-loop/docs/quick-start.md
                  </a>
                  .
                </p>
              </div>

              {/* Fresh session boundary notice */}
              <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-900 leading-relaxed font-sans space-y-1">
                <div className="font-bold font-mono text-amber-950 flex items-center gap-1.5">
                  <span>Fresh-Session Boundary:</span>
                </div>
                <p>
                  Scaffold project assets and follow the reported setup actions before starting the host session that should consume them. Replace <code className="font-mono bg-white/80 px-1 py-0.5 rounded border border-amber-300 text-amber-900 font-semibold">codex</code> with the coding host you actually use. The scaffold command installs repository assets; start a fresh host session so it can consume them. Projection alone does not prove runtime consumption.
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToWorkflow}
                  className="px-5 py-2.5 bg-[#2563eb] hover:bg-blue-700 text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>See the 4-Step Loop</span>
                </button>
              </div>
            </div>

            {/* Right Terminal Window */}
            <div className="w-full lg:w-auto lg:min-w-[500px]">
              <div className="bg-[#0B1528] rounded-2xl p-4 sm:p-5 font-mono text-xs sm:text-sm shadow-xl border border-slate-800 text-slate-100 relative group">
                {/* Traffic lights */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ef4444]" />
                    <span className="w-3 h-3 rounded-full bg-[#eab308]" />
                    <span className="w-3 h-3 rounded-full bg-[#22c55e]" />
                    <span className="ml-2 text-[10px] text-slate-400 font-mono">bash // quickstart</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAll}
                    className="text-[11px] font-mono text-slate-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer transition-colors"
                    title="Copy all commands"
                  >
                    {copiedIndex === 99 ? (
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Copied All
                      </span>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy All
                      </>
                    )}
                  </button>
                </div>

                {/* Command lines */}
                <div className="space-y-2.5">
                  {terminalCommands.map((cmd, i) => (
                    <div
                      key={cmd}
                      className="flex items-center justify-between group/cmd hover:bg-slate-800/60 p-1.5 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2.5 truncate font-mono">
                        <span className="text-cyan-400 select-none font-bold">$</span>
                        <span className="text-slate-100 select-all truncate">{cmd}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(cmd, i)}
                        className="opacity-60 group-hover/cmd:opacity-100 hover:text-cyan-400 p-1 cursor-pointer transition-all ml-2"
                        title="Copy command"
                      >
                        {copiedIndex === i ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* POSTER FOOTER ROW */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 text-xs text-slate-600">
            {/* GitHub link */}
            <a
              href="https://github.com/voku/agent-loop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono font-bold text-slate-900 hover:text-blue-600 transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>github.com/voku/agent-loop</span>
            </a>

            {/* Slogan & Grounding */}
            <div className="text-center sm:text-right space-y-0.5">
              <div className="font-extrabold text-slate-900 text-sm">
                Keep the agent. Add a workflow around it.
              </div>
              <div className="text-slate-500 text-xs">
                Verified release snapshot: 0.21.3 • 29 Nov 2026
              </div>
            </div>
          </div>

        </div>

        {/* ======================================================================= */}
        {/* THE EVERYDAY LOOP                                                       */}
        {/* ======================================================================= */}
        <section id="workflow-walkthrough" className="space-y-5 pt-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Everyday Workflow
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mt-1.5">
              The everyday loop is only four moves.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1 leading-relaxed">
              The host does not need to memorize Agent Loop's internal phases. It enters the task, follows the
              canonical next action, does normal engineering work when authorized, and finishes through the kernel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {workflowSteps.map((step) => (
              <div key={step.step} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-mono font-black text-sm shrink-0">
                    {step.step}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-950">{step.title}</h3>
                    <div className="mt-2 bg-slate-950 text-cyan-300 border border-slate-800 rounded-lg px-3 py-2 font-mono text-xs overflow-x-auto">
                      {step.command}
                    </div>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#0B1528] border border-slate-800 rounded-2xl p-5 sm:p-6 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400">
                The whole host contract
              </div>
              <div className="font-mono text-sm sm:text-base text-slate-200">
                enter → follow next_action → host work when authorized → finish → repeat
              </div>
              <p className="text-xs sm:text-sm text-slate-400">
                If <code className="font-mono text-cyan-300">finish</code> returns another action, continue from step 2.
                <code className="font-mono text-cyan-300"> none</code> means the lifecycle has no further action.
              </p>
            </div>

            <a
              href="https://github.com/voku/agent-loop/blob/main/docs/quick-start.md"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono text-xs font-black rounded-xl flex items-center gap-2 transition-colors shrink-0"
            >
              <span>Real Quick Start</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        <ObservedRunSection />
        <DecisionHistoryDemo />

        <DocsSection />

        <ToolchainSection />

        {/* DEEP DIVE ARCHITECTURE BANNER */}
        <div className="bg-gradient-to-r from-[#0B1528] via-[#10203a] to-[#0B1528] border border-cyan-800/60 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/70 border border-cyan-700/60 px-2.5 py-1 rounded-md">
              <Workflow className="w-3.5 h-3.5" />
              <span>Architecture Deep Dive</span>
            </div>
            <h3 className="text-2xl font-black tracking-tight text-white">
              Deep Dive: Three Ideas Explain the Architecture
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl font-normal">
              See the architecture through three practical ideas: one lifecycle, one semantic owner per kind of truth, and sparse learning that records only what actually happened.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab("deepdive");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="px-6 py-3.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer shrink-0 hover:scale-[1.02]"
          >
            <span>Explore Deep Dive</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </>
    )}
  </main>

      {/* ========================================================================= */}
      {/* GLOBAL FOOTER                                                             */}
      {/* ========================================================================= */}
      <footer className="border-t border-slate-200 bg-white py-6 px-4 text-xs font-mono text-slate-500 mt-12">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <AgentLoopMark className="w-6 h-3 text-slate-400" idPrefix="promo-footer-mark" />
            <span>voku/agent-loop • composer require --dev voku/agent-loop</span>
          </div>

          <div className="flex flex-wrap justify-center sm:justify-end items-center gap-3">
            <a href={CODELIGHT_MANIFESTO_URL} className="hover:text-blue-600 underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
              Codelight Manifesto
            </a>
            <span aria-hidden="true">•</span>
            <a
              href="https://github.com/voku/agent-loop"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors"
            >
              GitHub Repository
            </a>
            <span>•</span>
            <span className="text-slate-800 font-semibold font-sans">
              Keep the agent. Add a workflow around it.
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
