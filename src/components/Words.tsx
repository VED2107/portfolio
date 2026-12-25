/**
 * Splits a line into words so CSS can bring them in one after another (globals.css, "words").
 * The text stays ordinary text: nothing is hidden without the animation. `end` is a last word with
 * markup of its own; `from` carries the count on from an earlier line.
 */
export function Words({ children, end, from = 0 }: { children: string; end?: React.ReactNode; from?: number }) {
  const words: React.ReactNode[] = children.split(" ");
  if (end) words.push(end);
  return words.map((w, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="w" style={{ "--i": i + from } as React.CSSProperties}>
        {w}
      </span>
    </span>
  ));
}
