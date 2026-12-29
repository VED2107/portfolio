"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The ring of the mark, used as a selector: it holds still while the decisions pass, and the point
 * turns to the one being read. The first stop is the ring's own opening. Decorative: the headings
 * beside it carry the content.
 */
export function Dial({ count }: { count: number }) {
  const root = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const stops = [...root.current!.parentElement!.querySelectorAll(".decision")];
    // the line a decision is read at: the middle of the window, or under the header on a phone
    const line = matchMedia("(max-width: 760px)").matches ? "-28% 0px -72% 0px" : "-50% 0px -50% 0px";
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setAt(stops.indexOf(e.target))), { rootMargin: line });
    stops.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  const turn = (i: number) => `rotate(${(360 / count) * i}deg)`;
  return (
    <div ref={root} className="dial" aria-hidden>
      <svg viewBox="0 0 256 256">
        <path d="M228.46 186 A116 116 0 1 1 228.46 70" />
        {Array.from({ length: count - 1 }, (_, i) => (
          <circle key={i} className="dial-stop" cx="244" cy="128" r="2.4" style={{ transform: turn(i + 1) }} />
        ))}
        <circle className="dial-point" cx="244" cy="128" r="10" style={{ transform: turn(at) }} />
        <text key={at} x="128" y="164" textAnchor="middle">
          {at + 1}
        </text>
      </svg>
    </div>
  );
}
