"use client";
import Image from "next/image";
import { useState } from "react";

/** Five captures from one film, in timeline order. The playhead in each picture is NOVA's own. */
const FRAMES = 5;

/**
 * NOVA's cover seeks: move across it, or swipe on touch, and it cuts between real captures of the
 * player. Hard cuts, because that is what seeking looks like. Frames load on first contact.
 */
export function NovaReel({ alt, preload, sizes }: { alt: string; preload?: boolean; sizes: string }) {
  const [frame, setFrame] = useState(FRAMES - 1);
  const [armed, setArmed] = useState(false);
  function seek(e: React.PointerEvent) {
    setArmed(true);
    const r = e.currentTarget.getBoundingClientRect();
    setFrame(Math.min(FRAMES - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * FRAMES))));
  }
  return (
    <div className="reel" onPointerEnter={() => setArmed(true)} onPointerMove={seek}>
      {Array.from({ length: FRAMES }, (_, i) =>
        i === FRAMES - 1 || armed ? (
          <Image key={i} src={`/cover/nova-${i + 1}.webp`} alt={i === FRAMES - 1 ? alt : ""} fill sizes={sizes} quality={90} preload={preload && i === FRAMES - 1} loading={i === FRAMES - 1 ? undefined : "eager"} style={{ visibility: i === frame ? "visible" : "hidden" }} />
        ) : null,
      )}
    </div>
  );
}
