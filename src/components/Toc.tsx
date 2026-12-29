"use client";
import { useEffect, useRef, useState } from "react";

export type TocItem = { id: string; label: string };

/** Desktop: an index that floats at the foot of the screen, its point travelling to the chapter being read. Mobile: a contents disclosure. */
export function Toc({ items }: { items: TocItem[] }) {
  const [current, setCurrent] = useState(items[0]?.id);
  const root = useRef<HTMLElement>(null);
  const point = useRef<HTMLElement>(null);
  useEffect(() => {
    const go = () => {
      const a = root.current!.querySelector<HTMLElement>("[aria-current]");
      if (a) point.current!.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    go();
    const ro = new ResizeObserver(go); // the labels widen when the font arrives
    ro.observe(root.current!);
    return () => ro.disconnect();
  }, [current]);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setCurrent(seen[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <aside ref={root} className="toc" aria-label="On this page">
      <i ref={point} aria-hidden />
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={current === i.id ? "true" : undefined}>
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function TocMobile({ items }: { items: TocItem[] }) {
  return (
    <details className="toc-mobile">
      <summary>Contents</summary>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              onClick={(e) => {
                (e.currentTarget.closest("details") as HTMLDetailsElement | null)?.removeAttribute("open");
              }}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
