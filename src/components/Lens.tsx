"use client";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition, useEffect, useRef, useState } from "react";
import { LENS } from "@/lib/content";
import { createGlass, type Glass } from "@/lib/lens-glass";
import { useSettled } from "@/lib/settled";

const N = LENS.length;
const STEP = 360 / N;
const wrap = (n: number) => ((n % N) + N) % N;

/**
 * Ved's mark, used as a lens. The ring stays open to the right, as the mark always does, and the
 * vermilion point is the focus ring: turning it racks focus from one photograph to the next, with
 * the slight breathing a real lens has. It has weight: flick it and it coasts to where the throw
 * was going, then settles on a spring. Drag the point or press anywhere on the ring; from the
 * keyboard it is a slider. The photograph itself leads to About.
 */
export function Lens() {
  const root = useRef<HTMLDivElement>(null);
  const photos = useRef<(HTMLSpanElement | null)[]>([]);
  const angle = useRef(0); // unwrapped, so turning past the opening keeps going
  const raf = useRef(0);
  const dragging = useRef(false);
  const grip = useRef(0); // degrees between the pointer and the point when it was grabbed
  const trail = useRef<{ a: number; t: number }[]>([]);
  const [index, setIndex] = useState(0);
  const settled = useSettled();

  const canvas = useRef<HTMLCanvasElement>(null);
  const glass = useRef<Glass | null>(null);
  const tilt = useRef({ x: 0, y: 0 });

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /** Draws the photographs through the glass; until it can, the photographs underneath are shown. */
  function refract() {
    const at = angle.current / STEP;
    const from = Math.floor(at);
    const t = at - from;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images = photos.current.map((el) => el?.querySelector("img"));
    const drawn = glass.current?.draw(images, wrap(from), wrap(from + 1), calm ? Math.round(t) : t < 0.001 ? 0 : t, tilt.current);
    if (canvas.current) canvas.current.style.opacity = drawn ? "1" : "0";
  }

  useEffect(() => {
    const el = canvas.current!;
    const box = root.current!;
    glass.current = createGlass(el);
    if (!glass.current) return;
    refract();
    box.addEventListener("load", refract, true); // each photograph, as it arrives
    const ro = new ResizeObserver(refract);
    ro.observe(el);
    // the light on the glass follows the pointer, with some weight
    let frame = 0;
    const aim = { x: 0, y: 0 };
    const follow = () => {
      const t = tilt.current;
      t.x += (aim.x - t.x) * 0.09;
      t.y += (aim.y - t.y) * 0.09;
      box.style.transform = `perspective(1100px) rotateX(${(t.y * 11).toFixed(2)}deg) rotateY(${(t.x * 13).toFixed(2)}deg)`;
      refract();
      frame = Math.hypot(aim.x - t.x, aim.y - t.y) > 0.002 ? requestAnimationFrame(follow) : 0;
    };
    const look = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || scrollY > innerHeight) return;
      const r = box.getBoundingClientRect();
      aim.x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / innerWidth / 0.6));
      aim.y = Math.max(-1, Math.min(1, (r.top + r.height / 2 - e.clientY) / innerHeight / 0.6));
      frame ||= requestAnimationFrame(follow);
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) addEventListener("pointermove", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      box.removeEventListener("load", refract, true);
      removeEventListener("pointermove", look);
      glass.current?.dispose();
      glass.current = null;
    };
  }, []);

  function show(a: number) {
    angle.current = a;
    root.current?.style.setProperty("--a", `${a}deg`);
    const at = a / STEP;
    const from = Math.floor(at);
    const t = at - from;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const soft = calm || canvas.current?.style.opacity === "1" ? 0 : Math.sin(Math.PI * t); // the glass blurs for itself
    photos.current.forEach((el, i) => {
      if (!el) return;
      const back = i === wrap(from);
      const front = i === wrap(from + 1);
      el.style.opacity = back ? "1" : front ? String(calm ? Math.round(t) : t) : "0";
      el.style.zIndex = front ? "2" : back ? "1" : "0";
      el.style.filter = soft > 0.01 && (back || front) ? `blur(${(soft * 18).toFixed(1)}px)` : "";
      el.style.transform = soft > 0.01 ? `scale(${(1 + soft * 0.07).toFixed(3)})` : "";
    });
    refract();
    setIndex(wrap(Math.round(at)));
  }

  /** A spring from wherever the point is now, at the speed it already has (degrees per second). */
  function settle(target: number, velocity = 0) {
    cancelAnimationFrame(raf.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show(target);
    const w = (2 * Math.PI) / 0.4;
    const damping = velocity ? 0.8 : 1; // only a throw may overshoot
    let v = velocity;
    let last = performance.now();
    const step = (now: number) => {
      let a = angle.current;
      // small fixed steps keep the spring stable when a frame is late
      for (let left = Math.min(0.064, (now - last) / 1000); left > 0; left -= 0.004) {
        const dt = Math.min(0.004, left);
        v += (w * w * (target - a) - 2 * damping * w * v) * dt;
        a += v * dt;
      }
      last = now;
      if (Math.abs(target - a) < 0.05 && Math.abs(v) < 1) return show(target);
      show(a);
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }

  /** How fast the point was moving when it was let go; zero if the hand had stopped first. */
  function speed() {
    const now = performance.now();
    const recent = trail.current.filter((p) => now - p.t < 80);
    if (recent.length < 2) return 0;
    const first = recent[0];
    const v = ((angle.current - first.a) / Math.max(16, now - first.t)) * 1000;
    return Math.max(-1080, Math.min(1080, v));
  }

  function follow(e: React.PointerEvent) {
    const r = root.current!.getBoundingClientRect();
    const a = (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
    // the shortest way round from where the point is now
    const d = ((((a - grip.current - angle.current) % 360) + 540) % 360) - 180;
    return angle.current + d;
  }

  function down(e: React.PointerEvent<Element>) {
    if (e.button !== 0) return;
    cancelAnimationFrame(raf.current);
    dragging.current = true;
    trail.current = [];
    // Caught while still rolling in: carry on from where it is on screen, not from where it was going.
    const point = root.current!.querySelector(".lens-point")!;
    const landing = point.getAnimations();
    if (landing.length) {
      const m = new DOMMatrix(getComputedStyle(point).transform);
      landing.forEach((l) => l.cancel());
      angle.current = (Math.atan2(m.b, m.a) * 180) / Math.PI;
    }
    // The point stays under the finger where it was grabbed; a press on the ring calls it over.
    grip.current = 0;
    if (e.currentTarget instanceof HTMLElement) grip.current = follow(e) - angle.current;
    root.current!.dataset.held = "";
    e.currentTarget.setPointerCapture(e.pointerId);
    show(follow(e));
  }
  function move(e: React.PointerEvent) {
    if (!dragging.current) return;
    show(follow(e));
    trail.current.push({ a: angle.current, t: performance.now() });
  }
  function up() {
    if (!dragging.current) return;
    dragging.current = false;
    delete root.current!.dataset.held;
    const v = speed();
    // where the throw would come to rest (Apple's projection, deceleration 0.99)
    settle(Math.round((angle.current + (v / 1000) * 99) / STEP) * STEP, v);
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
                  {(i === 0 || settled) && <Image src={p.src} alt={i === index ? p.alt : ""} fill crossOrigin="anonymous" sizes="(max-width: 860px) 70vw, 480px" preload={i === 0} loading={i ? "eager" : undefined} fetchPriority={i ? "low" : "high"} />}
                </span>
              ))}
              <canvas ref={canvas} aria-hidden />
            </span>
          </ViewTransition>
        </Link>
        <svg viewBox="0 0 256 256" className="lens-ring" aria-hidden>
          <path d="M228.46 186 A116 116 0 1 1 228.46 70" pathLength={1} {...drag} />
        </svg>
        <button type="button" className="lens-point" role="slider" aria-label="Focus" aria-valuemin={1} aria-valuemax={N} aria-valuenow={index + 1} aria-valuetext={`Photograph ${index + 1} of ${N}: ${now.caption}`} onKeyDown={key} {...drag} />
      </div>
  );
}
