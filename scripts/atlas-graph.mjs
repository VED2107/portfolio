/**
 * Turns Atlas's own output for this repository into the data behind its cover.
 *   sb graph > graph.dot && sb analyze > analyze.txt
 *   node scripts/atlas-graph.mjs graph.dot analyze.txt 2026-12-23
 * Nothing is added or left out: every node and edge Atlas prints is in the picture.
 */
import { readFileSync, writeFileSync } from "node:fs";

const [dot, report, date] = process.argv.slice(2);
const src = readFileSync(dot, "utf8");
const text = readFileSync(report, "utf8").replace(/\x1b\[\d*m/g, "");
const one = (re) => {
  const m = re.exec(text);
  if (!m) throw new Error(`Not in the report: ${re}`);
  return Number(m[1]);
};

const names = new Map([...src.matchAll(/^\s*(n\d+) \[label="([^"]+)"\];$/gm)].map((m) => [m[1], m[2]]));
const links = [...src.matchAll(/^\s*(n\d+) -> (n\d+)/gm)].map((m) => [names.get(m[1]), names.get(m[2])]);

// Around the ring by folder, so neighbours belong together; packages come last.
const isFile = (n) => /\.(tsx?|mjs|mts|css|json)$/.test(n);
const group = (n) => (!isFile(n) ? 4 : n.startsWith("src/app") ? 0 : n.startsWith("src/components") ? 1 : n.startsWith("src/lib") ? 2 : 3);
const nodes = [...names.values()].sort((a, b) => group(a) - group(b) || a.localeCompare(b, "en"));
const out = {
  date,
  files: one(/files scanned: (\d+)/),
  findings: one(/(\d+) finding\(s\)/),
  health: one(/health: (\d+)\/100/),
  nodes: nodes.map((n) => ({ name: n, group: group(n) })),
  edges: links.map(([a, b]) => [nodes.indexOf(a), nodes.indexOf(b)]),
};
writeFileSync(new URL("../src/lib/atlas-graph.json", import.meta.url), JSON.stringify(out) + "\n");
console.log(out.files, "files,", nodes.length, "nodes,", links.length, "edges, health", out.health);
