"use client";
import { useEffect } from "react";

const CARDS = "a.card, button.card, .sky";

/**
 * Cards lean towards the pointer and catch the light, like the posters on an Apple TV. This only
 * reports where the pointer is over a card; the movement is CSS, and off for touch and reduced
 * motion. It also notes how far the page was scrolled when a link is pressed, so the page being
 * left can step back from where it stands.
 */
export function CardLight() {
  useEffect(() => {
    function onMove(e: PointerEvent) {
      const card = e.pointerType === "mouse" && (e.target as Element | null)?.closest<HTMLElement>(CARDS);
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--x", x.toFixed(3));
      card.style.setProperty("--y", y.toFixed(3));
    }
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest("a[href]");
      if (!link) return;
      const root = document.documentElement;
      root.style.setProperty("--left-at", `${scrollY}px`);
      // where the next page opens from: the point that was pressed, or the middle for a keyboard
      root.style.setProperty("--iris-x", e.detail ? `${e.clientX}px` : "50vw");
      root.style.setProperty("--iris-y", e.detail ? `${e.clientY}px` : "50vh");
      // with the lens still on screen its photograph becomes the portrait, so About skips its own opening
      root.toggleAttribute("data-from-lens", !!document.querySelector(".lens") && scrollY < innerHeight / 4);
    }
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
