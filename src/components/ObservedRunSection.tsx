import { useState } from "react";
import { ExternalLink, Footprints, UserCheck } from "lucide-react";

type RunStep = {
  step: string;
  command: string;
  exit: number;
  kind: string;
  note: string;
  human?: boolean;
};

// Condensed from the observed EMAIL-1 run in agent-loop docs/quick-start.md
// (released agent-loop 0.20.112, PHP 8.3.6, Claude Code as the host).
// Exit codes and returned next_action_kind values are the observed ones.
// Command names follow agent-loop 0.23, which renamed `init` to `setup`.
const runSteps: RunStep[] = [
  { step: "setup host-status", command: "vendor/bin/agent-loop setup host-status --agent=claude --format=json", exit: 0, kind: "command", note: "Asked for setup sync-policy; the re-check returned none." },
  { step: "enter (no Contract)", command: "vendor/bin/agent-loop enter EMAIL-1 --format=json", exit: 1, kind: "command_template", note: "Returned a workflow plan template for the agent to fill from evidence." },
  { step: "workflow plan", command: "vendor/bin/agent-loop workflow plan EMAIL-1 …", exit: 0, kind: "decision_required", note: "Wrote revision 1: two files in scope, vendor/bin/phpunit as validation. Authorized nothing." },
  { step: "workflow approve", command: "vendor/bin/agent-loop workflow approve EMAIL-1 --revision 1 --by <human>", exit: 0, kind: "—", note: "The developer read the approval card and approved. The only human decision in the run.", human: true },
  { step: "enter (approved)", command: "vendor/bin/agent-loop enter EMAIL-1 --format=json", exit: 0, kind: "command", note: "Prepared Run, Session and Recall; pointed at pipeline status." },
  { step: "pipeline submit (investigate)", command: "vendor/bin/agent-loop pipeline submit EMAIL-1 --outcome completed …", exit: 0, kind: "host_work", note: "Read-only investigation, submitted as completed." },
  { step: "pipeline submit (build)", command: "vendor/bin/agent-loop pipeline submit EMAIL-1 --outcome completed …", exit: 0, kind: "command", note: "The agent edited the two approved files; pointed at pipeline run." },
  { step: "pipeline run (pre-review-validation)", command: "vendor/bin/agent-loop pipeline run EMAIL-1 --workspace <checkout>", exit: 0, kind: "host_work", note: "Ran the Contract's validation before review." },
  { step: "pipeline submit (correctness-review)", command: "vendor/bin/agent-loop pipeline submit EMAIL-1 --outcome pass …", exit: 0, kind: "host_work", note: "Reviewed in a fresh subagent context; passed." },
  { step: "pipeline submit (blindspot-review)", command: "vendor/bin/agent-loop pipeline submit EMAIL-1 --outcome pass …", exit: 0, kind: "command_template", note: "Reviewed in a fresh subagent context; passed. Returned a pipeline run template for the candidate workspace." },
  { step: "pipeline run (verify)", command: "vendor/bin/agent-loop pipeline run EMAIL-1 --workspace <checkout>", exit: 0, kind: "command", note: "Ran the validation again on the exact candidate; pointed at finish." },
  { step: "finish ×3", command: "vendor/bin/agent-loop finish EMAIL-1 --format=json (and follow-up templates)", exit: 1, kind: "command_template", note: "Acknowledge the review digest, then record Learning. An unvalidated Finding was refused." },
  { step: "finish --learning follow_up_required", command: "vendor/bin/agent-loop finish EMAIL-1 --learning follow_up_required …", exit: 0, kind: "none", note: "complete=true. workflow status reports complete." }
];

const stages = [
  { title: "Plan & approval", start: 0, end: 4 },
  { title: "Investigate & build", start: 4, end: 7 },
  { title: "Validation & review", start: 7, end: 11 },
  { title: "Finish", start: 11, end: 13 },
] as const;

export function ObservedRunSection() {
  const [activeStage, setActiveStage] = useState(0);
  const [selectedStep, setSelectedStep] = useState(0);
  const stage = stages[activeStage];
  const selected = runSteps[selectedStep];
  return (
    <section id="observed-run" aria-labelledby="observed-run-title" className="space-y-5 pt-4">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
            <Footprints className="w-3.5 h-3.5" />
            One observed run
          </div>
          <h2 id="observed-run-title" className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mt-1.5">
            A real bug, from install to done.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-1 leading-relaxed">
            Task <code className="font-mono text-slate-900">EMAIL-1</code> fixed a case-sensitive domain check in a clean{" "}
            <code className="font-mono text-slate-900">voku/email-check</code> checkout. At every step the host ran the
            {" "}<code className="font-mono text-slate-900">next_action</code> the previous result returned. Your project can
            return different steps; the result you have wins over this table.
          </p>
        </div>
        <a
          href="https://github.com/voku/agent-loop/blob/531a13d039c615e1635f4c8518b42dcfd58d688c/docs/quick-start.md#existing-composer-project-one-governed-task-end-to-end"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold text-slate-800 hover:bg-slate-50 transition-colors self-start lg:self-auto"
        >
          <span>Full walkthrough</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Recorded run stages">
          {stages.map((item, index) => (
            <button key={item.title} type="button" aria-pressed={activeStage === index}
              onClick={() => { setActiveStage(index); setSelectedStep(item.start); }}
              className={`rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${activeStage === index ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-800 hover:bg-slate-200"}`}>
              {item.title}
            </button>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="grid gap-2" role="group" aria-label={`${stage.title} steps`}>
            {runSteps.slice(stage.start, stage.end).map((row, offset) => {
              const index = stage.start + offset;
              return <button key={row.step} type="button" aria-pressed={selectedStep === index} onClick={() => setSelectedStep(index)}
                className={`rounded-lg border px-3 py-2 text-left text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${selectedStep === index ? "border-blue-600 bg-blue-50 text-blue-900 font-bold" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
                {row.human ? "Human decision: " : ""}{row.step}
              </button>;
            })}
          </div>
          <div className="min-w-0 rounded-xl bg-slate-50 border border-slate-200 p-4" aria-live="polite">
            <h3 className="font-bold text-slate-950">{selected.human ? "Human decision: " : ""}{selected.step}</h3>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-600">Recorded command <span className="normal-case font-normal">(representative; 0.23 names, placeholders and … are shortened)</span></p>
            <code className="mt-1 block break-words font-mono text-sm text-blue-800">{selected.command}</code>
            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <div><dt className="font-semibold text-slate-600">Exit</dt><dd className="font-mono text-slate-950">{selected.exit}</dd></div>
              <div><dt className="font-semibold text-slate-600">Returned kind</dt><dd className="font-mono text-slate-950 break-all">{selected.human ? "Human decision; " : ""}{selected.kind}</dd></div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">{selected.note}</p>
          </div>
        </div>
        <p className="text-sm text-slate-600">Recorded example, not a live execution. Exit 1 can mean the workflow needs another action.</p>
      </div>

      <details className="group rounded-2xl border border-slate-200 bg-white">
        <summary className="cursor-pointer rounded-2xl px-4 py-4 font-semibold text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Show the full recorded table</summary>
      <div className="bg-white border-t border-slate-200 rounded-b-2xl shadow-xs overflow-hidden">
        <div role="region" aria-label="Observed run steps, scroll horizontally" tabIndex={0} className="relative overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-mono uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-3 font-bold">Step</th>
                <th scope="col" className="px-4 py-3 font-bold">Exit</th>
                <th scope="col" className="px-4 py-3 font-bold">Returned</th>
                <th scope="col" className="px-4 py-3 font-bold">What happened</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {runSteps.map((row) => (
                <tr key={row.step} className={row.human ? "bg-amber-50/70" : undefined}>
                  <td className="px-4 py-3 font-mono text-xs sm:text-sm font-bold text-slate-900 whitespace-nowrap">
                    {row.step}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    <span
                      className={`inline-block min-w-6 text-center px-1.5 py-0.5 rounded border ${
                        row.exit === 0
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                          : "bg-slate-100 border-slate-200 text-slate-700"
                      }`}
                    >
                      {row.exit}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">
                    {row.human ? (
                      <span className="inline-flex items-center gap-1 text-amber-800 font-bold">
                        <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="sr-only">Human decision, returned kind: </span>
                        {row.kind}
                      </span>
                    ) : (
                      <span className="text-blue-700">{row.kind}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs sm:text-sm text-slate-600 leading-snug min-w-[16rem]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 leading-relaxed">
          In this run, exit 1 indicated an incomplete step or refusal; non-zero exits can also signal errors. Observed with released agent-loop 0.20.112,
          PHP 8.3.6 and Claude Code as the host. Command names are those of agent-loop 0.23; in the observed 0.20.112 release, <code className="font-mono">setup</code> was still <code className="font-mono">init</code>.
        </div>
      </div>
      </details>
    </section>
  );
}
