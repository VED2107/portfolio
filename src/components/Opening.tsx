"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useSettled } from "@/lib/settled";

/** Real captures of the products, already used in the case studies. Five rows of four. */
const WALL = [
  ["amr-dashboard", "nova-home", "accounic-dash", "stc-steps"],
  ["atlas-site", "vogue-home", "swiftdrop-site", "atelier-reports"],
  ["stc-home", "nova-details", "amr-method", "vogue-scroll"],
  ["accounic-people", "snowbros-home", "atelier", "lunora-home"],
  ["atelier-inventory", "nova-error", "accounic-activity", "atlas-report"],
];

/**
 * The first screen holds still while the lens opens: scrolling widens the ring until you have
 * passed through it, into a wall of the work itself. The movement is a CSS scroll timeline; this
 * only measures where the lens sits. Without scroll timelines, or with reduced motion, the intro
 * is an ordinary section and the wall is not rendered on screen.
 */
export function Opening({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const settled = useSettled();

  useEffect(() => {
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>(".opening-stage")!;
    const lens = el.querySelector<HTMLElement>(".lens")!;
    function measure() {
      // offset* ignores transforms, so this is right even when measured half way through the opening.
      let x = lens.offsetWidth / 2;
      let y = lens.offsetHeight / 2;
      for (let n: HTMLElement | null = lens; n && n !== stage; n = n.offsetParent as HTMLElement | null) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      const r = lens.offsetWidth * 0.405;
      const far = Math.hypot(Math.max(x, stage.offsetWidth - x), Math.max(y, stage.offsetHeight - y));
      const vars = { "--cx": `${x}px`, "--cy": `${y}px`, "--r": `${r}px`, "--grow": `${far / r}`, "--pin": `${Math.max(0, stage.offsetHeight - innerHeight)}px` };
      for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(lens);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={root} className="opening">
      <div className="opening-stage">
        {children}
        <div className="wall" aria-hidden>
          <div className="wall-plane">
            {WALL.map((row, i) => (
              <div key={i} className="wall-row" style={{ "--way": i % 2 ? -1 : 1 } as React.CSSProperties}>
                {row.map((name) => (
                  <span key={name}>
                    {settled && <Image src={`/work/${name}.webp`} alt="" fill sizes="(max-width: 760px) 100vw, 34vw" loading="eager" fetchPriority="low" />}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="wall-line">
            <span>
              Here is the work.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
