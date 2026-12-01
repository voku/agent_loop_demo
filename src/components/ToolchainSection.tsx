import { Boxes, ExternalLink } from "lucide-react";

type Package = {
  name: string;
  owns: string;
  // One checkable guarantee, taken from the "You get" list of the package README.
  guarantee: string;
  group: "core" | "context" | "human" | "related" | "works-with";
};

// Mirrors the "Part of the Agent Loop toolchain" table in each agent-* README.
const packages: Package[] = [
  {
    name: "agent-loop",
    owns: "Task Contracts, lifecycle, next actions, validation and review gates",
    guarantee: "One explicit next_action at a time; only finish can report done.",
    group: "core"
  },
  {
    name: "agent-kanban",
    owns: "Git-native Markdown board and card semantics",
    guarantee: "A write against a stale revision exits 3 before the file is touched.",
    group: "core"
  },
  {
    name: "agent-session",
    owns: "Per-task working memory, decisions and checkpoints",
    guarantee: "A validation record cannot claim passed with a non-zero exit code.",
    group: "core"
  },
  {
    name: "agent-map",
    owns: "Read-only repository symbol maps and typed edit plans",
    guarantee: "Plans are evidence, not authority: safe, review_required or blocked.",
    group: "context"
  },
  {
    name: "agent-edit",
    owns: "Transactional, verified application of edit plans",
    guarantee: "Never calls a model: apply transactionally, then verify and check residue.",
    group: "context"
  },
  {
    name: "agent-graph",
    owns: "Deterministic SQLite graph index and runtime",
    guarantee: "Bundled sqlite-vec is checksum-verified; schema v2 kept query results identical.",
    group: "context"
  },
  {
    name: "agent-recall-compiler",
    owns: "Bounded task context (Recall) and prompt recipes",
    guarantee: "Identical inputs produce an identical bundle SHA-256.",
    group: "context"
  },
  {
    name: "agent-learning",
    owns: "Reviewable findings, proposals and durable guidance",
    guarantee: "Confidence is never validation; observation and conclusion stay separate.",
    group: "core"
  },
  {
    name: "agent-skills",
    owns: "Portable engineering skills for coding agents",
    guarantee: "20 skills whose metadata and structure CI validates.",
    group: "human"
  },
  {
    name: "agent-ui",
    owns: "Local server-rendered control plane for humans",
    guarantee: "Unknown owner states render neutrally instead of being guessed.",
    group: "human"
  },
  {
    name: "agent-decision",
    owns: "Experimental bounded, advisory-only decision helper",
    guarantee: "Every receipt says advisory_only and lifecycle_mutation=false.",
    group: "related"
  },
  {
    name: "agent-dotfiles",
    owns: "Shell dotfiles for non-interactive agent shells",
    guarantee: "agent_head says when it truncates; agent_deactivate undoes what activation set.",
    group: "related"
  },
  {
    name: "phpstan-agent-format",
    owns: "PHPStan error formatter for coding-agent repair loops",
    guarantee: "Same input, same report bytes; the exit code stays PHPStan's.",
    group: "works-with"
  },
  {
    name: "itp-context",
    owns: "Architecture context attributes and enum rules for PHP projects",
    guarantee: "itp-context-validate exits 1 and names the broken rule case.",
    group: "works-with"
  }
];

const groupStyle: Record<Package["group"], { label: string; chip: string }> = {
  core: { label: "workflow", chip: "bg-blue-50 border-blue-200 text-blue-800" },
  context: { label: "code & context", chip: "bg-cyan-50 border-cyan-200 text-cyan-800" },
  human: { label: "people & skills", chip: "bg-emerald-50 border-emerald-200 text-emerald-800" },
  related: { label: "standalone", chip: "bg-slate-100 border-slate-200 text-slate-700" },
  "works-with": { label: "works with", chip: "bg-amber-50 border-amber-200 text-amber-800" }
};

export function ToolchainSection() {
  return (
    <section id="toolchain" aria-labelledby="toolchain-title" className="space-y-5 pt-4">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md">
          <Boxes className="w-3.5 h-3.5" />
          The toolchain
        </div>
        <h2 id="toolchain-title" className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mt-1.5">
          One owner per kind of truth. One guarantee you can check.
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-1 leading-relaxed">
          Each package owns one concern and can be used on its own.{" "}
          <code className="font-mono text-slate-900">voku/agent-loop</code> composes them into one governed workflow;
          installing it pulls in the workflow owners it needs. Every README opens with what it guarantees, a
          quickstart, and links into its docs.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Ownership overview">
        {[
          { title: "Human & coding host", detail: "The human makes authority-bearing decisions; the host performs authorized work.", names: "Human · coding host · optional agent-ui and agent-skills" },
          { title: "Workflow kernel", detail: "Contracts and lifecycle route the next action and reconcile completion.", names: "agent-loop" },
          { title: "Task & evidence owners", detail: "Board state, working memory and validation records retain task facts.", names: "agent-kanban · agent-session" },
          { title: "Code & context", detail: "Repository maps, edit plans and bounded context support the work.", names: "agent-map · agent-edit · agent-graph · agent-recall-compiler" },
          { title: "Learning", detail: "Findings and reviewed guidance can inform a deterministic check when warranted.", names: "agent-learning" },
        ].map((area) => (
          <article key={area.title} className="rounded-2xl border border-slate-200 bg-white p-4">
            <h3 className="font-bold text-slate-950">{area.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{area.detail}</p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-blue-800">{area.names}</p>
          </article>
        ))}
      </div>
      <p className="text-sm leading-relaxed text-slate-600">These describe responsibilities, not Composer dependency edges. Some tools are optional, standalone or work alongside the stack.</p>

      <details className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <summary className="cursor-pointer rounded-lg font-semibold text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Explore package details and guarantees</summary>
      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {packages.map((pkg) => {
          const style = groupStyle[pkg.group];
          return (
            <li key={pkg.name}>
              <a
                href={`https://github.com/voku/${pkg.name}#readme`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full flex flex-col gap-2 bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs hover:border-blue-300 hover:shadow-xs transition-all group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-black text-slate-950 group-hover:text-blue-700 transition-colors">
                    {pkg.name}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-snug">{pkg.owns}</p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug border-l-2 border-blue-500 pl-2 flex-1">
                  {pkg.guarantee}
                </p>
                <span className={`self-start text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${style.chip}`}>
                  {style.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      </details>
    </section>
  );
}
