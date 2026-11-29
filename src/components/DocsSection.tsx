import { BookOpen, ExternalLink } from "lucide-react";

const DOCS_BASE = "https://github.com/voku/agent-loop/blob/main/docs/";

type DocLink = {
  question: string;
  title: string;
  path: string;
};

// Every path exists in voku/agent-loop docs/; the docs index routes the rest.
const docLinks: DocLink[] = [
  {
    question: "I want to run my first governed task",
    title: "Your first governed task",
    path: "quick-start.md"
  },
  {
    question: "What may enter and finish ask me to do?",
    title: "Lifecycle contract",
    path: "workflow/lifecycle.md"
  },
  {
    question: "Which decisions stay with me, the human?",
    title: "Human authority",
    path: "workflow/humans.md"
  },
  {
    question: "I am the coding agent. What do I follow?",
    title: "Coding-agent field guide",
    path: "workflow/ai.md"
  },
  {
    question: "My project is not plain PHP",
    title: "Non-PHP projects",
    path: "reference/non-php-projects.md"
  },
  {
    question: "Show me everything",
    title: "Documentation index",
    path: "README.md"
  }
];

export function DocsSection() {
  return (
    <section id="docs" aria-labelledby="docs-title" className="space-y-5 pt-4">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md">
          <BookOpen className="w-3.5 h-3.5" />
          Documentation
        </div>
        <h2 id="docs-title" className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mt-1.5">
          Start from your question.
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-1 leading-relaxed">
          The docs live next to the code they describe, so they are versioned with every release.
          Each package README in the toolchain below links its own docs the same way.
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {docLinks.map((doc) => (
          <li key={doc.path}>
            <a
              href={DOCS_BASE + doc.path}
              target="_blank"
              rel="noopener noreferrer"
              className="h-full flex flex-col gap-1.5 bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs hover:border-blue-300 hover:shadow-xs transition-all group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span className="text-xs sm:text-sm text-slate-600 leading-snug">{doc.question}</span>
              <span className="flex items-center justify-between gap-2 font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                {doc.title}
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
