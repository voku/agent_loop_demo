import { Boxes, ExternalLink } from "lucide-react";

type Package = {
  name: string;
  owns: string;
  group: "core" | "context" | "human" | "related";
};

// Mirrors the "Part of the Agent Loop toolchain" table in each agent-* README.
const packages: Package[] = [
  { name: "agent-loop", owns: "Task Contracts, lifecycle, next actions, validation and review gates", group: "core" },
  { name: "agent-kanban", owns: "Git-native Markdown board and card semantics", group: "core" },
  { name: "agent-session", owns: "Per-task working memory, decisions and checkpoints", group: "core" },
  { name: "agent-map", owns: "Read-only repository symbol maps and typed edit plans", group: "context" },
  { name: "agent-edit", owns: "Transactional, verified application of edit plans", group: "context" },
  { name: "agent-graph", owns: "Deterministic SQLite graph index and runtime", group: "context" },
  { name: "agent-recall-compiler", owns: "Bounded task context (Recall) and prompt recipes", group: "context" },
  { name: "agent-learning", owns: "Reviewable findings, proposals and durable guidance", group: "core" },
  { name: "agent-skills", owns: "Portable engineering skills for coding agents", group: "human" },
  { name: "agent-ui", owns: "Local server-rendered control plane for humans", group: "human" },
  { name: "agent-decision", owns: "Experimental bounded, advisory-only decision helper", group: "related" },
  { name: "agent-dotfiles", owns: "Shell dotfiles for non-interactive agent shells", group: "related" }
];

const groupStyle: Record<Package["group"], { label: string; chip: string }> = {
  core: { label: "workflow", chip: "bg-blue-50 border-blue-200 text-blue-800" },
  context: { label: "code & context", chip: "bg-cyan-50 border-cyan-200 text-cyan-800" },
  human: { label: "people & skills", chip: "bg-emerald-50 border-emerald-200 text-emerald-800" },
  related: { label: "standalone", chip: "bg-slate-100 border-slate-200 text-slate-700" }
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
          One owner per kind of truth.
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-1 leading-relaxed">
          Each package owns one concern and can be used on its own.{" "}
          <code className="font-mono text-slate-900">voku/agent-loop</code> composes them into one governed workflow;
          installing it pulls in the workflow owners it needs.
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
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
                <p className="text-xs sm:text-sm text-slate-600 leading-snug flex-1">{pkg.owns}</p>
                <span className={`self-start text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${style.chip}`}>
                  {style.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
