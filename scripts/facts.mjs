// Writes src/facts.json: what the page says about agent-loop, read from its latest release, so that it cannot get old.
import { writeFile } from "node:fs/promises";

const load = async (url, kind = "text") => {
  const answer = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!answer.ok) throw new Error(`${url} answered ${answer.status}`);
  return answer[kind]();
};

/** The cells of the first Markdown table whose head matches. */
const table = (text, head) => {
  const lines = text.split("\n");
  const at = lines.findIndex((line) => head.test(line));
  const rows = [];
  for (let i = at + 2; at >= 0 && lines[i]?.startsWith("|"); i++) {
    rows.push(lines[i].split("|").slice(1, -1).map((cell) => cell.trim().replaceAll("`", "")));
  }
  if (rows.length === 0) throw new Error(`The table ${head} is gone from the documentation of agent-loop.`);
  return rows;
};

const releases = (await load("https://repo.packagist.org/p2/voku/agent-loop.json", "json")).packages["voku/agent-loop"];
const { version, time } = releases.find((release) => /^\d+\.\d+\.\d+$/.test(release.version));
const at = `https://raw.githubusercontent.com/voku/agent-loop/${version}`;
const [readme, standalone] = await Promise.all([load(`${at}/README.md`), load(`${at}/docs/standalone.md`)]);

const agents = readme.replace(/\s+/g, " ").match(/around the agent you already use \(([^)]+)\)/)?.[1].split(", ");
if (!agents || agents.length < 3) throw new Error("The list of coding agents is gone from the README of agent-loop.");

const facts = {
  version,
  date: time.slice(0, 10),
  agents,
  languages: table(readme, /^\| *\| Errors of a checker, on their lines \| Declarations in the map \|/),
  platforms: table(standalone, /^\| Platform \| Archive \|/).map(([name, archive]) => ({
    name,
    id: archive.match(/<version>-(.+)\.tar\.gz/)[1]
  }))
};
await writeFile(new URL("../src/facts.json", import.meta.url), JSON.stringify(facts, null, 2) + "\n");
console.log(`facts: agent-loop ${version} of ${facts.date}, ${facts.languages.length} rows of languages, ${agents.length} agents`);
