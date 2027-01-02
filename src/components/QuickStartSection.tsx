import type { ReactNode } from "react";
import { useState } from "react";
import facts from "../facts.json";
import { CommandBlock } from "./CommandBlock";

const DOCS = "https://github.com/voku/agent-loop/blob/main/docs/";
const WORKSPACE_URL = "https://voku.github.io/agent-workspace/";

type Way = "production" | "open-source";

const ways: { id: Way; title: string; detail: string }[] = [
  { id: "production", title: "Production code", detail: "One install for all your projects. It brings its own PHP, and your dependencies stay as they are." },
  { id: "open-source", title: "Open source, or to change agent-loop", detail: "A folder of its own in the project. Everybody gets the same version, and you can edit its PHP files while you use it." }
];

const standalone = (platform: string) => {
  const mac = platform.startsWith("macos");

  return `version=${facts.version}; platform=${platform}
url="https://github.com/voku/agent-loop/releases/download/$version"
curl -fsSLO "$url/agent-loop-$version-$platform.tar.gz"
curl -fsSLO "$url/SHA256SUMS"
mkdir -p ~/.local/share${mac ? "" : " ~/.local/bin"}
${mac ? "shasum -a 256" : "sha256sum"} --ignore-missing -c SHA256SUMS \\
  && tar -xzf "agent-loop-$version-$platform.tar.gz" -C ~/.local/share \\
  && ${mac ? "sudo mkdir -p /usr/local/bin \\\n  && sudo " : ""}ln -sf ~/.local/share/agent-loop/agent-loop ${mac ? "/usr/local/bin/agent-loop" : '~/.local/bin/agent-loop\nexport PATH="$HOME/.local/bin:$PATH"'}`;
};

const folder = `mkdir -p tools/agent-loop
composer require --dev --working-dir=tools/agent-loop "voku/agent-loop:^${facts.version.split(".").slice(0, 2).join(".")}"
echo '/tools/*/vendor/' >> .gitignore`;

const link = "font-semibold text-blue-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";

const pick = (on: boolean) =>
  `cursor-pointer rounded-xl border text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
    on ? "border-blue-700 bg-blue-50 ring-1 ring-blue-700" : "border-slate-300 bg-white hover:border-blue-400"
  }`;

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="grid gap-3 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
      <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 font-bold text-white">{n}</span>
      <div className="min-w-0 space-y-3">
        <h3 className="text-lg font-bold text-slate-950 sm:pt-1.5">{title}</h3>
        {children}
      </div>
    </li>
  );
}

export function QuickStartSection() {
  const [way, setWay] = useState<Way>("production");
  const [platform, setPlatform] = useState(facts.platforms[0].id);
  const program = way === "production" ? "agent-loop" : "tools/agent-loop/vendor/bin/agent-loop";

  return (
    <section id="quick-start" aria-labelledby="quick-start-title" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
      <h2 id="quick-start-title" className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Quick start</h2>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
        You need a Git project with a first commit, and the coding agent you already use. What is your project?
      </p>

      <div role="group" aria-label="What is your project?" className="mt-5 grid gap-3 md:grid-cols-2">
        {ways.map((one) => (
          <button key={one.id} type="button" aria-pressed={way === one.id} onClick={() => setWay(one.id)} className={`${pick(way === one.id)} p-4`}>
            <span className="block text-base font-bold text-slate-950">{one.title}</span>
            <span className="mt-1 block text-sm leading-relaxed text-slate-700">{one.detail}</span>
          </button>
        ))}
      </div>

      <ol className="mt-8 space-y-8">
        <Step n={1} title={`Install agent-loop ${facts.version}`}>
          {way === "production" ? (
            <>
              <div role="group" aria-label="Your system" className="flex flex-wrap gap-2">
                {facts.platforms.map((one) => (
                  <button key={one.id} type="button" aria-pressed={platform === one.id} onClick={() => setPlatform(one.id)} className={`${pick(platform === one.id)} min-h-11 px-4 text-sm font-semibold`}>
                    {one.name}
                  </button>
                ))}
              </div>
              <CommandBlock label="In any directory">{standalone(platform)}</CommandBlock>
              <p className="text-sm leading-relaxed text-slate-700">
                {platform.startsWith("macos")
                  ? "The link is in /usr/local/bin, because Git hooks on macOS do not see ~/.local/bin. "
                  : "The last line is for this shell. On Debian and Ubuntu ~/.local/bin is on PATH after the next login; elsewhere add that line to the profile of your shell. "}
                <a className={link} href={`${DOCS}standalone.md`}>What is in the archive</a>
              </p>
            </>
          ) : (
            <>
              <CommandBlock label="In your project, with PHP 8.3 or newer and Composer">{folder}</CommandBlock>
              <p className="text-sm leading-relaxed text-slate-700">
                Commit <code>tools/agent-loop/composer.json</code> and <code>composer.lock</code>. To change the PHP files of
                agent-loop, turn them into Git checkouts. The next command already runs your change:
              </p>
              <CommandBlock label="Only to change agent-loop itself">{"composer reinstall 'voku/agent-*' --prefer-source --working-dir=tools/agent-loop"}</CommandBlock>
              <p className="text-sm leading-relaxed text-slate-700">
                To keep a change, commit it on a branch of its own there and push it before you run this again: a commit without a
                branch is deleted. <a className={link} href={`${DOCS}quick-start.md#in-a-folder-of-its-own`}>More about this folder</a>
              </p>
            </>
          )}
        </Step>

        <Step n={2} title="Set up your project">
          <CommandBlock label="In your project">{`${program} setup scaffold --prefix=SHOP --agent=claude`}</CommandBlock>
          <p className="text-sm leading-relaxed text-slate-700">
            SHOP is the first part of your task ids, such as SHOP-1. Instead of <code>claude</code> name your agent, such as <code>codex</code>; agent-loop
            works with {facts.agents.slice(0, -1).join(", ")} and {facts.agents.at(-1)}. This writes a board and the
            instructions for your agent into the project.
          </p>
        </Step>

        <Step n={3} title="Give your agent a task">
          <p className="text-sm leading-relaxed text-slate-700">Start a new session of your agent in the project, and write for example:</p>
          <CommandBlock label="To your agent" wrap>{"Finish the setup of agent-loop. Then plan this task with it:\nthe total of the cart has to be rounded to two digits."}</CommandBlock>
          <p className="text-sm leading-relaxed text-slate-700">
            It comes back with a plan: the goal, the files it may change and the checks that must pass. Say yes, and it starts.
            {" "}<a className={link} href={`${DOCS}quick-start.md`}>One real task, step by step</a>
          </p>
        </Step>
      </ol>

      <p className="mt-8 border-t border-slate-200 pt-6 text-base leading-relaxed text-slate-700">
        <b className="text-slate-950">Do you prefer to see it?</b> <a className={link} href={WORKSPACE_URL}>agent-workspace</a> is a
        terminal app for Linux x86_64 with the board, the plan with your decision, the diff and the code in one window. It brings agent-loop along.
      </p>
    </section>
  );
}
