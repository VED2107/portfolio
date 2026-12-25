"use client";
import { useState } from "react";
import graph from "@/lib/atlas-graph.json";

const C = 400;
const R = 262;
const N = graph.nodes.length;
const round = (n: number) => Math.round(n * 100) / 100;
/** Files sit on the same 300° ring as the mark, open to the right. */
const angleOf = (i: number) => 30 + ((i + 0.5) * 300) / N;
const at = (deg: number, r: number) => [round(C + r * Math.cos((deg * Math.PI) / 180)), round(C + r * Math.sin((deg * Math.PI) / 180))];

const EDGES = graph.edges.map(([a, b]) => {
  const [x1, y1] = at(angleOf(a), R);
  const [x2, y2] = at(angleOf(b), R);
  return `M${x1} ${y1}Q${C} ${C} ${x2} ${y2}`;
});
const short = (n: string) => n.replace(/^src\//, "").replace(/^(app|components|lib)\/(?=.)/, "").replace(/\/page\.tsx$/, "").replace("[slug]", "work");

/**
 * Atlas, run on this website: every file and package, and every import between them, laid out on
 * the ring. Point at a name to see only what it touches. The data is Atlas's own `graph` output.
 */
export function AtlasRing() {
  const [on, setOn] = useState<number | null>(null);
  const touches = (e: number[]) => on === null || e[0] === on || e[1] === on;
  const near = on === null ? null : new Set(graph.edges.filter(touches).flat());
  return (
    <svg viewBox="0 0 800 800" className="atlas-ring" data-on={on !== null || undefined} role="img" aria-label={`The import graph of this website, drawn by Atlas: ${N} files and packages, ${graph.edges.length} imports, health ${graph.health} out of 100.`} onPointerLeave={() => setOn(null)}>
      <g className="ring-edges">
        {EDGES.map((d, i) => (
          <path key={i} d={d} pathLength={1} className={on !== null && touches(graph.edges[i]) ? "hit" : undefined} />
        ))}
      </g>
      {graph.nodes.map((n, i) => {
        const a = angleOf(i);
        const flip = a > 90 && a < 270;
        return (
          <g key={n.name} className={`ring-node g${n.group}${near?.has(i) ? " hit" : ""}`} transform={`rotate(${round(a)} ${C} ${C})`} onPointerEnter={() => setOn(i)}>
            <rect x={C + R - 6} y={C - 12} width={140} height={24} fill="transparent" />
            <rect x={C + R} y={C - 2} width={12} height={4} />
            <text x={C + R + 20} y={C} dominantBaseline="central" textAnchor={flip ? "end" : "start"} transform={flip ? `rotate(180 ${C + R + 20} ${C})` : undefined}>
              {short(n.name)}
            </text>
          </g>
        );
      })}
      <circle cx={C + R + 6} cy={C} r="15" fill="#e8664a" />
    </svg>
  );
}
