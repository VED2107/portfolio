import { SHORT, TICK, sealOf } from "@/lib/seal";

/** A name's seal. Ink follows currentColor, the point follows the accent, as in Ved's own mark. */
export function Seal({ name, className = "", title }: { name: string; className?: string; title?: string }) {
  const { initial, ticks } = sealOf(name);
  return (
    <svg viewBox="0 0 256 256" className={`seal ${className}`} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <g stroke="currentColor" strokeWidth={4} strokeDasharray={`${TICK} ${TICK}`}>
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeDashoffset={t.long ? 0 : TICK - SHORT} style={{ "--t": i } as React.CSSProperties} />
        ))}
      </g>
      <text x="126" y="162" textAnchor="middle" fill="currentColor" className="seal-letter">
        {initial}
      </text>
      <circle cx="221" cy="128" r="12" fill="var(--accent)" />
    </svg>
  );
}
