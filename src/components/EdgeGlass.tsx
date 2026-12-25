/**
 * The soft glass along the bottom of the screen: eight bands, each blurring twice as much as the
 * one above it, so the page melts away instead of being cut off. CSS clears it at the end of the page.
 */
export function EdgeGlass() {
  return (
    <div className="edge" aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <i key={i} style={{ "--blur": `${0.15625 * 2 ** i}px`, "--from": `${i * 12.5}%` } as React.CSSProperties} />
      ))}
    </div>
  );
}
