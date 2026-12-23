"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Experiment } from "@/lib/content";
import { Seal } from "./Seal";
import { ArrowLeft, ArrowRight, CloseIcon } from "./icons";

/** One column width, varied heights: screens sit wide, photos at their own shape, repositories tall, with their seal. */
function aspectOf(e: Experiment) {
  if (e.repo) return "3 / 4";
  return e.img ? `${e.img.w} / ${e.img.h}` : "4 / 3";
}

/**
 * A horizontal strip the visitor moves: native swipe and trackpad scroll, the arrow keys, and
 * previous/next buttons. It never moves by itself.
 */
export function Experiments({ items, head }: { items: Experiment[]; head: React.ReactNode }) {
  const strip = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [active, setActive] = useState<Experiment | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // Track the ends so the buttons can say when there's nothing further.
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const onScroll = () => setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function nudge(d: 1 | -1) {
    const el = strip.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: d * Math.max(280, el.clientWidth * 0.7), behavior: calm ? "auto" : "smooth" });
  }

  function open(e: Experiment, from: HTMLElement) {
    opener.current = from;
    setActive(e);
  }
  useEffect(() => {
    const d = dialog.current;
    if (active && d && !d.open) d.showModal();
  }, [active]);
  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <div className="wrap exp-head">
        {head}
        <div className="exp-controls" role="group" aria-label="Experiments controls">
          <button type="button" className="ctrl" onClick={() => nudge(-1)} disabled={edges.start} aria-label="Previous experiments">
            <ArrowLeft />
          </button>
          <button type="button" className="ctrl" onClick={() => nudge(1)} disabled={edges.end} aria-label="Next experiments">
            <ArrowRight />
          </button>
        </div>
      </div>

      <ul ref={strip} className="strip" aria-label="Experiments and smaller builds" tabIndex={0}>
        {items.map((e) => (
          <li key={e.id}>
            <button type="button" className="exp" onClick={(ev) => open(e, ev.currentTarget)} aria-haspopup="dialog">
              <span className="exp-media" style={{ aspectRatio: aspectOf(e) }}>
                {e.img ? (
                  <Image src={e.img.src} alt={e.img.alt} fill sizes="(max-width: 760px) 80vw, 34vw" />
                ) : (
                  <span className="exp-type">
                    <Seal name={e.title} />
                    <span className="t-meta">{e.repo}</span>
                  </span>
                )}
              </span>
              <span className="exp-cap">
                <b>{e.title}</b>
                <span>{e.context}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="sheet"
        aria-labelledby="exp-title"
        onClose={() => {
          setActive(null);
          opener.current?.focus();
        }}
        onClick={(ev) => {
          if (ev.target === ev.currentTarget) close();
        }}
      >
        {active && (
          <>
            <button type="button" className="icon-btn sheet-close" onClick={close} aria-label="Close">
              <CloseIcon />
            </button>
            {active.img && (
              <Image src={active.img.src} alt={active.img.alt} width={active.img.w} height={active.img.h} sizes="880px" style={{ display: "block", width: "100%", height: "auto" }} />
            )}
            <div className="sheet-body">
              <p className="t-meta" style={{ margin: 0 }}>
                {active.context} · {active.role}
              </p>
              <h3 id="exp-title" className="t-h2">
                {active.title}
              </h3>
              <p className="t-body" style={{ margin: 0, maxWidth: "62ch" }}>
                {active.detail}
              </p>
              {active.href && (
                <a href={active.href} className="arrow-link" rel="noopener">
                  <span className="label">{active.href.includes("github.com") ? "View the repository" : "Visit the site"}</span> <span className="ar up">↗</span>
                </a>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
