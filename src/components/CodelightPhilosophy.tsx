import { ExternalLink, FileCheck, RefreshCw, ShieldCheck } from "lucide-react";

export const CODELIGHT_MANIFESTO_URL = "https://gist.github.com/voku/40d89d49259eaa598a903fcfeb615b9b";

const principles = [
  {
    icon: FileCheck,
    title: "Evidence over confidence",
    description: "Tests, validation receipts and review evidence support claims.",
    mechanism: "Contracts define success; recorded validation and review evidence support claims about the checked state."
  },
  {
    icon: ShieldCheck,
    title: "Autonomy with authority",
    description: "Human-approved Contracts define the boundary for agent work.",
    mechanism: "Approved Contracts bound the work; canonical next actions expose decisions that need human authority."
  },
  {
    icon: RefreshCw,
    title: "Structural learning",
    description: "Reviewed guidance can become a test or deterministic check.",
    mechanism: "Resumable task state preserves progress; reviewed findings can become tests, typed APIs or deterministic checks."
  }
] as const;

export function CodelightPhilosophy({ detailed = false }: { detailed?: boolean }) {
  const titleId = detailed ? "codelight-deep-dive-title" : "codelight-title";

  return (
    <section
      id={detailed ? "codelight-deep-dive" : "codelight"}
      aria-labelledby={titleId}
      className="scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-6 lg:p-8 space-y-5"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-blue-700">
            The philosophy behind Agent Loop
          </div>
          <h2 id={titleId} className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">
            {detailed ? "From engineering principles to practice." : "Better engineering, not just better AI."}
          </h2>
          {detailed ? (
            <p className="text-sm sm:text-base leading-relaxed text-slate-700">
              The Codelight Manifesto treats software engineering as an evidence-driven, continuously learning process in which humans and AI agents collaborate under incomplete knowledge. Autonomy comes from clear objectives, verifiable evidence, and explicit decision boundaries, rather than blind trust or ever-growing sets of rules. The goal is not to eliminate mistakes entirely, but to make them detectable, understandable, recoverable, and less likely to recur through structural improvements.
            </p>
          ) : (
            <p className="text-sm sm:text-base leading-relaxed text-slate-700">
              The Codelight Manifesto frames software engineering as an evidence-driven learning process.
              Humans and agents work with incomplete knowledge; Agent Loop puts that philosophy into practice.
            </p>
          )}
        </div>
        <a
          href={CODELIGHT_MANIFESTO_URL}
          className="inline-flex items-center gap-2 self-start shrink-0 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-semibold text-blue-800 hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Read the Codelight Manifesto
          <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
        </a>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {principles.map(({ icon: Icon, title, description, mechanism }) => (
          <li key={title} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
            <div className="min-w-0 space-y-1">
              <h3 className="text-sm font-bold text-slate-950">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{detailed ? mechanism : description}</p>
            </div>
          </li>
        ))}
      </ul>
      {detailed && (
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          These are design principles, not a claim that every engineering judgment can or should be enforced by software.
        </p>
      )}
    </section>
  );
}
