"use client";
import { useEffect, useState } from "react";

/** True once the first screen has loaded, or on the first scroll or touch: the moment to fetch pictures it does not show. */
export function useSettled() {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const go = () => setSettled(true);
    const events = ["load", "scroll", "pointerdown", "keydown"] as const;
    if (document.readyState === "complete") {
      const id = setTimeout(go);
      return () => clearTimeout(id);
    }
    events.forEach((e) => addEventListener(e, go, { once: true, passive: true }));
    return () => events.forEach((e) => removeEventListener(e, go));
  }, []);
  return settled;
}
