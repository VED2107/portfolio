/**
 * The thinking left in: short engineering notes pinned to each project cover, like review
 * comments on a screenshot. They appear on hover or focus, or all at once when the visitor turns
 * notes on in the header. Coordinates are percentages of each cover in Cover.tsx; every note
 * restates a fact already in work.ts or visible on the product. Desktop only.
 */
type Note = { x: number; y: number; text: string; side: "l" | "r" };

const NOTES: Record<string, Note[]> = {
  "amr-drug-repurposing": [
    { x: 71, y: 26, text: "One capsule is one medicine. All 1,761 are here.", side: "l" },
    { x: 26, y: 92, text: "Candidates, counted. Never called cures.", side: "r" },
  ],
  nova: [{ x: 13, y: 5, text: "Only what libmpv confirmed: codec, size, decoder.", side: "r" }],
  "stc-academy": [
    { x: 77, y: 40, text: "The ball climbs as you scroll the real site.", side: "l" },
    { x: 54, y: 77, text: "Every step opens the courses for that class.", side: "l" },
  ],
  "vinnys-atelier": [{ x: 42, y: 84, text: "Only a signed webhook can mark this paid.", side: "r" }],
  accounic: [{ x: 32, y: 42, text: "Computed by the database, not the app.", side: "r" }],
};

export function Notes({ slug }: { slug: string }) {
  const notes = NOTES[slug];
  if (!notes) return null;
  return (
    <ol className="notes" aria-label="Ved's notes on this screen">
      {notes.map((n, i) => (
        <li key={n.text} className={`note note-${n.side}`} style={{ left: `${n.x}%`, top: `${n.y}%`, "--n": i } as React.CSSProperties}>
          <span className="note-dot" aria-hidden />
          <span className="note-card">
            <span className="note-no" aria-hidden>
              {i + 1}
            </span>
            {n.text}
          </span>
        </li>
      ))}
    </ol>
  );
}
