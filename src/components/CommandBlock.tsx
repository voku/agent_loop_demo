import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Commands that are copied as they are shown. */
export function CommandBlock({ label, children, wrap = false }: { label: string; children: string; wrap?: boolean }) {
  const [said, setSaid] = useState("Copy");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setSaid("Copied");
    } catch {
      setSaid("Not copied");
    }
    setTimeout(() => setSaid("Copy"), 2000);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0B1528] text-slate-100">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 py-1 pl-4 pr-1 text-sm text-slate-300">
        <span>{label}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`${said}: ${label}`}
          className="flex min-h-11 items-center gap-2 rounded-lg px-3 font-semibold hover:text-cyan-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-300"
        >
          {said === "Copied" ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
          {said}
        </button>
      </div>
      <pre tabIndex={0} aria-label={label} className={`overflow-x-auto p-4 font-mono text-[13px] leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-300 sm:text-sm ${wrap ? "whitespace-pre-wrap" : ""}`}>
        <code>{children}</code>
      </pre>
    </div>
  );
}
