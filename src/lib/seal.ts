/**
 * The open seal, for any name. A name is hashed to 64 bits, and the bits become 64 ticks around
 * the ring of Ved's mark: long for 1, short for 0, first bit just below the opening, clockwise.
 * No randomness, no clock, no server: the same name draws the same seal on any machine.
 */

/** FNV-1a, 64-bit, over the UTF-8 bytes. */
export function fnv1a64(text: string) {
  let h = BigInt("0xcbf29ce484222325");
  const prime = BigInt("0x100000001b3");
  for (const byte of new TextEncoder().encode(text)) h = BigInt.asUintN(64, (h ^ BigInt(byte)) * prime);
  return h.toString(16).padStart(16, "0");
}

/** Case, accents typed two ways, and stray spaces don't make a different person. */
export function normalise(name: string) {
  return name.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
}

export type Tick = { x1: number; y1: number; x2: number; y2: number; long: boolean };

// The mark's own geometry (brand/ved-2026): centre 128, outer radius 104, stroke 22, opening 60°.
const C = 128;
const OUTER = 104;
export const TICK = 22;
export const SHORT = 8;

const TICKS = Array.from({ length: 64 }, (_, i) => {
  const a = ((30 + ((i + 0.5) * 300) / 64) * Math.PI) / 180;
  const at = (r: number) => [C + r * Math.cos(a), C + r * Math.sin(a)].map((n) => Math.round(n * 100) / 100);
  const [x1, y1] = at(OUTER);
  const [x2, y2] = at(OUTER - TICK);
  return { x1, y1, x2, y2 };
});

export function sealOf(name: string) {
  const hash = fnv1a64(normalise(name));
  const bits = BigInt(`0x${hash}`).toString(2).padStart(64, "0");
  return {
    hash,
    initial: (Array.from(name.trim())[0] ?? "").toLocaleUpperCase("en"),
    ticks: TICKS.map((t, i): Tick => ({ ...t, long: bits[i] === "1" })),
  };
}
