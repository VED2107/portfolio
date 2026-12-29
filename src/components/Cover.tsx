/**
 * Project covers. Each is the product itself, chosen for the one thing it should be remembered by,
 * on its own colour: no device frames, no staged scenes, nothing redrawn. Live sites use their own
 * phone layout on phones. Rebuilt by scripts/capture-work.mjs and scripts/compose-covers.py.
 */
import { getImageProps } from "next/image";
import { AtlasRing } from "./AtlasRing";
import { NovaReel } from "./NovaReel";
import { Loop } from "./Loop";

type Cover = { w: number; h: number; field: string; alt: string; phone?: { w: number; h: number }; kind?: "ring" | "reel" | "loop"; fit?: string };

export const COVERS: Record<string, Cover> = {
  "amr-drug-repurposing": {
    w: 2880,
    h: 1560,
    phone: { w: 1170, h: 892 },
    field: "#f5f4ee",
    alt: "The AMR Drug Repurposing site: 'Old medicines, new questions.' beside one large capsule drawn from 1,761 small ones, a capsule per approved medicine, 1,019 of them coloured as repurposing candidates.",
  },
  nova: { w: 1440, h: 900, field: "#000", kind: "reel", alt: "NOVA playing Tears of Steel. The title bar reports H264, 1280×534, hardware decoding; the orange timeline marks the place in the film." },
  "snowbros-atlas": { w: 1, h: 1, field: "#111110", kind: "ring", alt: "" },
  "stc-academy": {
    w: 2880,
    h: 1660,
    phone: { w: 1170, h: 910 },
    field: "#fffdf3",
    alt: "The STC Academy home page: 'From Class 1 to JEE and NEET, one step at a time.' above five yellow steps, one per stage, with a ball resting on the top one.",
  },
  "vinnys-atelier": { w: 1360, h: 1700, field: "#0f4a47", fit: "50% 45%", alt: "The till's summary panel over an open invoice: three garments, a 10% discount, a net amount of ₹807.30, and Razorpay selected." },
  accounic: { w: 1640, h: 1230, field: "#0b5a41", fit: "0% 0%", alt: "Accounic's overview, close up: a net position of ₹500, with receivable and payable beneath it." },
  "skill-deck": {
    w: 2880,
    h: 1560,
    phone: { w: 1170, h: 612 },
    field: "#161412",
    alt: "The Skill Deck site: 'Every skill. One shortcut.' beside a long file of cards, each with a skill's name, standing behind the app window in warm light.",
  },
  swiftdrop: { w: 1920, h: 854, field: "#121014", kind: "loop", alt: "SwiftDrop's site, 'Send anything. Directly.', with its transfer console running: files travel as coloured beads from a phone to a PC while the speed changes." },
};

/** `wide` is the case-study crop, where a tall cover would push the story off the screen. */
export function CoverArt({ slug, preload, wide, sizes = "(max-width: 760px) 100vw, 1376px" }: { slug: string; preload?: boolean; wide?: boolean; sizes?: string }) {
  const c = COVERS[slug];
  if (!c) return null;
  const tall = wide && c.w / c.h < 1.5;
  const style = { "--ratio": tall ? "16 / 10" : `${c.w} / ${c.h}`, "--ratio-phone": c.phone ? `${c.phone.w} / ${c.phone.h}` : c.kind === "loop" ? "1 / 1" : undefined, "--fit": c.fit, background: c.field } as React.CSSProperties;

  if (c.kind === "ring")
    return (
      <div className="cover cover-ring" style={{ background: c.field }}>
        <AtlasRing />
      </div>
    );
  if (c.kind === "reel")
    return (
      <div className="cover" style={style}>
        <NovaReel alt={c.alt} preload={preload} sizes={sizes} />
      </div>
    );
  if (c.kind === "loop")
    return (
      <div className="cover" style={style}>
        <Loop src="/cover/swiftdrop.mp4" poster="/cover/swiftdrop.webp" label={c.alt} />
      </div>
    );

  const load = preload ? ({ loading: "eager", fetchPriority: "high" } as const) : {};
  const { props } = getImageProps({ src: `/cover/${slug}.webp`, alt: c.alt, width: c.w, height: c.h, sizes, quality: 90, ...load });
  const phone = c.phone && getImageProps({ src: `/cover/${slug}-m.webp`, alt: c.alt, width: c.phone.w, height: c.phone.h, sizes: "100vw", quality: 90 }).props.srcSet;
  return (
    <div className="cover" style={style}>
      <picture>
        {phone && <source media="(max-width: 760px)" srcSet={phone} sizes="100vw" />}
        <img {...props} alt={c.alt} />
      </picture>
    </div>
  );
}
