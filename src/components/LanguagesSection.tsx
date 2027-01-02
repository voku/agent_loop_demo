import facts from "../facts.json";

const DOCS = "https://github.com/voku/agent-loop/blob/main/docs/reference/";
const link = "font-semibold text-blue-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";

/** "yes" stands out, what it needs is beside it. */
function Cell({ text }: { text: string }) {
  const [, answer, rest] = text.match(/^(yes|no)(?:, (.*))?$/) ?? [null, text, ""];
  return (
    <>
      <b className={answer === "yes" ? "text-emerald-800" : "text-slate-950"}>{answer}</b>
      {rest ? `, ${rest}` : ""}
    </>
  );
}

export function LanguagesSection() {
  return (
    <section id="languages" aria-labelledby="languages-title" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
      <h2 id="languages-title" className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">It works with your language</h2>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
        The plan, your approval, the checks and the review are the same in every language, and any command can be a check. For
        these languages agent-loop also knows the code. One project can have several of them.
      </p>
      <div role="region" aria-label="Supported languages" tabIndex={0} className="mt-5 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm sm:text-base">
          <thead className="text-sm text-slate-600">
            <tr>
              <th scope="col" className="border-b border-slate-300 py-3 pr-6 font-semibold">Language</th>
              <th scope="col" className="border-b border-slate-300 py-3 pr-6 font-semibold">Shows errors of your checkers on their lines</th>
              <th scope="col" className="border-b border-slate-300 py-3 font-semibold">Finds classes and functions for the agent</th>
            </tr>
          </thead>
          <tbody>
            {facts.languages.map(([language, errors, declarations]) => (
              <tr key={language}>
                <th scope="row" className="border-b border-slate-200 py-3 pr-6 font-bold text-slate-950">{language}</th>
                <td className="border-b border-slate-200 py-3 pr-6 text-slate-700"><Cell text={errors} /></td>
                <td className="border-b border-slate-200 py-3 text-slate-700"><Cell text={declarations} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-700">
        <a className={link} href={`${DOCS}non-php-projects.md#a-language-that-is-not-in-the-list`}>Add a language</a> with a few lines
        in the settings of your project. <a className={link} href={`${DOCS}analyzers.md`}>Which checkers it finds by itself</a>
      </p>
    </section>
  );
}
