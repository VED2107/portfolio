"use client";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition, useEffect, useRef, useState } from "react";
import { LENS } from "@/lib/content";

const N = LENS.length;
const STEP = 360 / N;
const wrap = (n: number) => ((n % N) + N) % N;

/**
 * Ved's mark, used as a lens. The ring stays open to the right, as the mark always does, and the
 * vermilion point is the focus ring: turning it racks focus from one photograph to the next, with
 * the slight breathing a real lens has. Drag the point or press anywhere on the ring; from the
 * keyboard it is a slider. The photograph itself leads to About.
 */
export function Lens() {
  const root = useRef<HTMLDivElement>(null);
  const photos = useRef<(HTMLSpanElement | null)[]>([]);
  const angle = useRef(0); // unwrapped, so turning past the opening keeps going
  const raf = useRef(0);
  const dragging = useRef(false);
  const [index, setIndex] = useState(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  function show(a: number) {
    angle.current = a;
    root.current?.style.setProperty("--a", `${a}deg`);
    const at = a / STEP;
    const from = Math.floor(at);
    const t = at - from;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const soft = calm ? 0 : Math.sin(Math.PI * t);
    photos.current.forEach((el, i) => {
      if (!el) return;
      const back = i === wrap(from);
      const front = i === wrap(from + 1);
      el.style.opacity = back ? "1" : front ? String(calm ? Math.round(t) : t) : "0";
      el.style.zIndex = front ? "2" : back ? "1" : "0";
      el.style.filter = soft > 0.01 && (back || front) ? `blur(${(soft * 18).toFixed(1)}px)` : "";
      el.style.transform = soft > 0.01 ? `scale(${(1 + soft * 0.07).toFixed(3)})` : "";
    });
    setIndex(wrap(Math.round(at)));
  }

  function settle(target: number) {
    cancelAnimationFrame(raf.current);
    const start = angle.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show(target);
    const ms = 260 + Math.min(360, Math.abs(target - start) * 4);
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      show(start + (target - start) * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }

  function follow(e: React.PointerEvent) {
    const r = root.current!.getBoundingClientRect();
    const a = (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
    // the shortest way round from where the point is now
    const d = ((((a - angle.current) % 360) + 540) % 360) - 180;
    return angle.current + d;
  }

  function down(e: React.PointerEvent<Element>) {
    if (e.button !== 0) return;
    cancelAnimationFrame(raf.current);
    dragging.current = true;
    root.current!.dataset.held = "";
    e.currentTarget.setPointerCapture(e.pointerId);
    show(follow(e));
  }
  function move(e: React.PointerEvent) {
    if (dragging.current) show(follow(e));
  }
  function up() {
    if (!dragging.current) return;
    dragging.current = false;
    delete root.current!.dataset.held;
    settle(Math.round(angle.current / STEP) * STEP);
  }
  function key(e: React.KeyboardEvent) {
    const here = Math.round(angle.current / STEP);
    const to = { ArrowRight: here + 1, ArrowDown: here + 1, ArrowLeft: here - 1, ArrowUp: here - 1, Home: here - index, End: here - index + N - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    settle(to * STEP);
  }

  const drag = { onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up };
  const now = LENS[index];

  return (
    <div className="lens-block">
      <div ref={root} className="lens">
        <Link href="/about" className="lens-glass" aria-label="About Ved">
          <ViewTransition name="ved-photo" share="photo-morph" default="none">
            <span className="lens-photos">
              {LENS.map((p, i) => (
                <span
                  key={p.src}
                  ref={(el) => {
                    photos.current[i] = el;
                  }}
                  style={{ opacity: i ? 0 : 1 }}
                >
                  <Image src={p.src} alt={i === index ? p.alt : ""} fill sizes="(max-width: 860px) 76vw, 440px" preload={i === 0} fetchPriority={i ? "low" : "high"} />
                </span>
              ))}
            </span>
          </ViewTransition>
        </Link>
        <svg viewBox="0 0 256 256" className="lens-ring" aria-hidden>
          <path d="M228.46 186 A116 116 0 1 1 228.46 70" pathLength={1} {...drag} />
          {[90, 180, 270].map((a) => (
            <circle key={a} cx={128 + 116 * Math.round(Math.cos((a * Math.PI) / 180))} cy={128 + 116 * Math.round(Math.sin((a * Math.PI) / 180))} r="2.4" />
          ))}
        </svg>
        <button type="button" className="lens-point" role="slider" aria-label="Focus" aria-valuemin={1} aria-valuemax={N} aria-valuenow={index + 1} aria-valuetext={`Photograph ${index + 1} of ${N}: ${now.caption}`} onKeyDown={key} {...drag} />
      </div>
      <p className="lens-cap">
        <span className="t-meta">
          {index + 1}/{N}
        </span>
        <span>{now.caption}</span>
        <span className="lens-hint">Turn the red point</span>
      </p>
    </div>
  );
}
