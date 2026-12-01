import { ExternalLink, Footprints, UserCheck } from "lucide-react";

type RunStep = {
  step: string;
  exit: number;
  kind: string;
  note: string;
  human?: boolean;
};

// Condensed from the observed EMAIL-1 run in agent-loop docs/quick-start.md
// (released agent-loop 0.20.112, PHP 8.3.6, Claude Code as the host).
// Exit codes and returned next_action_kind values are the observed ones.
const runSteps: RunStep[] = [
  { step: "init host-status", exit: 0, kind: "command", note: "Asked for setup sync-policy; the re-check returned none." },
  { step: "enter (no Contract)", exit: 1, kind: "command_template", note: "Returned a workflow plan template for the agent to fill from evidence." },
  { step: "workflow plan", exit: 0, kind: "decision_required", note: "Wrote revision 1: two files in scope, vendor/bin/phpunit as validation. Authorized nothing." },
  { step: "workflow approve", exit: 0, kind: "—", note: "The developer read the approval card and approved. The only human decision in the run.", human: true },
  { step: "enter (approved)", exit: 0, kind: "command", note: "Prepared Run, Session and Recall; pointed at pipeline status." },
  { step: "pipeline submit (investigate)", exit: 0, kind: "host_work", note: "Read-only investigation, submitted as completed." },
  { step: "pipeline submit (build)", exit: 0, kind: "command", note: "The agent edited the two approved files; pointed at pipeline run." },
  { step: "pipeline run (pre-review-validation)", exit: 0, kind: "host_work", note: "Ran the Contract's validation before review." },
  { step: "pipeline submit (correctness-review)", exit: 0, kind: "host_work", note: "Reviewed in a fresh subagent context; passed." },
  { step: "pipeline submit (blindspot-review)", exit: 0, kind: "command_template", note: "Reviewed in a fresh subagent context; passed. Returned a pipeline run template for the candidate workspace." },
  { step: "pipeline run (verify)", exit: 0, kind: "command", note: "Ran the validation again on the exact candidate; pointed at finish." },
  { step: "finish ×3", exit: 1, kind: "command_template", note: "Acknowledge the review digest, then record Learning. An unvalidated Finding was refused." },
  { step: "finish --learning follow_up_required", exit: 0, kind: "none", note: "complete=true. workflow status reports complete." }
];

export function ObservedRunSection() {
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
          href="https://github.com/voku/agent-loop/blob/main/docs/quick-start.md"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold text-slate-800 hover:bg-slate-50 transition-colors self-start lg:self-auto"
        >
          <span>Full walkthrough</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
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
          Exit 1 means &ldquo;not done yet, here is the next step&rdquo;, not failure. Observed with released agent-loop 0.20.112,
          PHP 8.3.6 and Claude Code as the host.
        </div>
      </div>
    </section>
  );
}
