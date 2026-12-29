"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mark } from "./icons";

/** Where the point comes to rest after it rolls out, in the mark's own units. The same place is in globals.css (.lost-mark circle). */
const REST = { x: 150, y: 92 };

/**
 * The point has rolled out of the ring and off along the floor. It can be picked up, thrown, and put
 * back: near its place the ring takes it, anywhere else it falls and rolls. The button does the same
 * for a keyboard, and nothing here is needed to leave the page.
 */
export function Lost() {
  const box = useRef<HTMLDivElement>(null);
  const pos = useRef({ ...REST });
  const raf = useRef(0);
  const held = useRef<{ dx: number; dy: number; trail: { x: number; y: number; t: number }[] } | null>(null);
  const [home, setHome] = useState(false);

  const point = () => box.current!.querySelector("circle")!;
  const place = (x: number, y: number) => {
    pos.current = { x, y };
    const el = point();
    el.style.animation = "none";
    el.style.translate = `${x}px ${y}px`;
  };

  /** Runs `move` once per small step until it says it has finished. */
  function run(move: (dt: number) => boolean) {
    cancelAnimationFrame(raf.current);
    let last = performance.now();
    const frame = (now: number) => {
      let done = false;
      for (let left = Math.min(0.064, (now - last) / 1000); left > 0 && !done; left -= 0.004) done = move(Math.min(0.004, left));
      last = now;
      if (!done) raf.current = requestAnimationFrame(frame);
    };
    raf.current = requestAnimationFrame(frame);
  }

  function putBack(vx = 0, vy = 0) {
    setHome(true);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return place(0, 0);
    const w = (2 * Math.PI) / 0.4;
    run((dt) => {
      let { x, y } = pos.current;
      vx += (-w * w * x - 1.6 * w * vx) * dt;
      vy += (-w * w * y - 1.6 * w * vy) * dt;
      x += vx * dt;
      y += vy * dt;
      const done = Math.hypot(x, y) < 0.2 && Math.hypot(vx, vy) < 4;
      place(done ? 0 : x, done ? 0 : y);
      return done;
    });
  }

  function drop(vx: number, vy: number) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return place(pos.current.x, REST.y);
    // the walls are the edges of the window
    const m = point().ownerSVGElement!.getScreenCTM()!;
    const left = -m.e / m.a - 221 + 12;
    const top = -m.f / m.d - 128 + 12;
    const right = (document.documentElement.clientWidth - m.e) / m.a - 221 - 12;
    vx = Math.max(-1400, Math.min(1400, vx));
    vy = Math.max(-1400, Math.min(1400, vy));
    run((dt) => {
      let { x, y } = pos.current;
      vy += 1500 * dt;
      x += vx * dt;
      y += vy * dt;
      if (y > REST.y) {
        y = REST.y;
        vy = vy > 60 ? -vy * 0.45 : 0;
      }
      if (y < top) {
        y = top;
        vy *= -0.45;
      }
      if (y === REST.y) vx *= Math.exp(-1.6 * dt);
      if (x < left || x > right) {
        x = Math.min(right, Math.max(left, x));
        vx *= -0.6;
      }
      place(x, y);
      return y === REST.y && !vy && Math.abs(vx) < 3;
    });
  }

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const units = (e: React.PointerEvent) => {
    const m = point().ownerSVGElement!.getScreenCTM()!;
    return { x: (e.clientX - m.e) / m.a - 221, y: (e.clientY - m.f) / m.d - 128 };
  };
  function down(e: React.PointerEvent) {
    if (e.button !== 0 || e.target !== point()) return;
    cancelAnimationFrame(raf.current);
    const p = units(e);
    // caught while it is still rolling, it stays under the hand
    const r = point().getBoundingClientRect();
    const m = point().ownerSVGElement!.getScreenCTM()!;
    const x = (r.left + r.width / 2 - m.e) / m.a - 221;
    const y = (r.top + r.height / 2 - m.f) / m.d - 128;
    held.current = { dx: x - p.x, dy: y - p.y, trail: [] };
    point().setPointerCapture(e.pointerId);
    place(x, y);
    setHome(false);
  }
  function move(e: React.PointerEvent) {
    const h = held.current;
    if (!h) return;
    const p = units(e);
    place(p.x + h.dx, Math.min(REST.y, p.y + h.dy));
    h.trail.push({ ...pos.current, t: performance.now() });
  }
  function up() {
    const h = held.current;
    if (!h) return;
    held.current = null;
    const now = performance.now();
    const from = h.trail.find((p) => now - p.t < 80);
    const s = from ? Math.max(16, now - from.t) / 1000 : 1;
    const vx = from ? (pos.current.x - from.x) / s : 0;
    const vy = from ? (pos.current.y - from.y) / s : 0;
    if (Math.hypot(pos.current.x, pos.current.y) < 34) putBack(vx, vy);
    else drop(vx, vy);
  }

  return (
    <div ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <Mark className="lost-mark" />
      <h1 className="t-display">
        Nothing at this address. The point has rolled away.
      </h1>
      <p className="t-lead lost-say" role="status">
        {home ? "Back where it belongs. Now, where were you going?" : "Pick it up and put it back in the ring, or carry on without it."}
      </p>
      <div className="intro-actions">
        <Link href="/" className="arrow-link">
          <span className="label">Go to the homepage</span> <span className="ar">→</span>
        </Link>
        <Link href="/about#shipped" className="arrow-link">
          <span className="label">See everything shipped</span> <span className="ar">→</span>
        </Link>
        {!home && (
          <button type="button" className="arrow-link" onClick={() => putBack()}>
            <span className="label">Put it back</span>
          </button>
        )}
      </div>
    </div>
  );
}
