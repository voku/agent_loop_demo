import { useState } from "react";
import { ArrowRight, Check, History, RotateCcw } from "lucide-react";

const examples = [
  { title: "Keep one document", effect: "The next save replaces the previous explanation.", cost: "A link opened later can show a different version." },
  { title: "Pin the version", effect: "The card and the decision refer to the same snapshot.", cost: "Each distinct explanation uses local storage." },
  { title: "Keep only a checksum", effect: "A retained copy can be checked against its digest.", cost: "The digest alone cannot restore the original wording." },
];

export function DecisionHistoryDemo() {
  const [selected, setSelected] = useState<number | null>(null);
  const pinned = selected === 1;
  return (
    <section id="decision-history" aria-labelledby="history-title" className="space-y-5 pt-4">
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-blue-700 uppercase">
          <History size={16} aria-hidden /> Interactive example
        </span>
        <h2 id="history-title" className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mt-2">
          Which explanation did the decision use?
        </h2>
        <p className="mt-2 text-slate-600 max-w-3xl">
          You open a card showing version A. A teammate saves version B before you answer.
          Choose how to keep the evidence. This simulation stays in your browser.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {examples.map((choice, index) => (
          <button type="button" key={choice.title} aria-pressed={selected === index}
            className={`text-left rounded-2xl border-2 p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${selected === index ? "bg-blue-50 border-blue-600" : "bg-white border-slate-200 hover:border-blue-400"}`}
            onClick={() => setSelected(index)}>
            <span className="flex items-center justify-between text-xs font-mono font-bold text-blue-700">
              {index === 1 ? "02 · Agent recommendation" : `0${index + 1}`}
              {selected === index && <Check size={18} aria-hidden />}
            </span>
            <span className="block font-bold text-slate-950 mt-3">{choice.title}</span>
            <span className="block text-sm mt-2 text-slate-700">{choice.effect}</span>
            <span className="block text-sm mt-2 text-slate-600">{choice.cost}</span>
          </button>
        ))}
      </div>
      <div className="bg-slate-950 text-white rounded-2xl p-5 sm:p-7" aria-live="polite">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm font-mono">
          <span>01 · Card A</span><ArrowRight className="text-slate-400 rotate-90 sm:rotate-0" size={16} aria-hidden />
          <span>02 · Save B</span><ArrowRight className="text-slate-400 rotate-90 sm:rotate-0" size={16} aria-hidden />
          <span className={pinned ? "text-emerald-300" : "text-amber-200"}>
            03 · {selected === null ? "Choose a policy" : pinned ? "A remains available" : selected === 0 ? "Only B remains" : "A needs an external copy"}
          </span>
        </div>
        {selected !== null && <div className="mt-5 border-t border-slate-700 pt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-200">Selected: {examples[selected].title} · Human rationale: unknown · Reading: unverified</p>
          <button type="button" className="text-cyan-300 font-bold text-sm inline-flex items-center gap-2" onClick={() => setSelected(null)}><RotateCcw size={14} aria-hidden /> Reset</button>
        </div>}
      </div>
      <details className="rounded-2xl border border-slate-200 p-5 text-sm text-slate-700">
        <summary className="cursor-pointer font-bold text-slate-950">Follow an actual change from code to evidence</summary>
        <p className="mt-3">The terminal and web review needed to count the same changes. A shared parser counts additions and deletions inside diff hunks, excluding file headers.</p>
        <p className="mt-3">For VISUAL-2, the recorded candidate tree matched the merge commit. Git and the rendered review both counted 127 additions and 3 deletions. The older record has no verified explanation reference.</p>
        <div className="flex flex-wrap gap-5 mt-4 text-blue-700 font-semibold underline">
          <a href="https://github.com/voku/agent-loop/pull/1736">Review the PR</a>
          <a href="https://github.com/voku/agent-loop/blob/efbeac8c/src/Workflow/HumanReviewDiff.php">Inspect the parser</a>
          <a href="https://github.com/voku/agent-loop/blob/efbeac8c/tests/WorkflowHumanReviewCommandTest.php">Read the regression tests</a>
        </div>
      </details>
      <details className="rounded-2xl border border-slate-200 p-5 text-sm text-slate-700">
        <summary className="cursor-pointer font-bold text-slate-950">Did a planning omission improve the next task?</summary>
        <p className="mt-3">A configuration change missed coupled files. The proposed guidance asks agents to inspect a sibling setting and its callers before setting scope.</p>
        <p className="mt-3">The open question is whether an independent agent receives and applies that guidance on the next comparable task. A saved finding alone cannot answer it.</p>
        <a className="inline-block mt-4 text-blue-700 font-semibold underline" href="https://github.com/voku/agent-loop/issues/1716#issuecomment-7650051129">Inspect the observed omission and experiment</a>
      </details>
    </section>
  );
}
