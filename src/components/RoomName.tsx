import { getFiling } from "@/lib/content";

/** How wide each name is set, as [font-stretch %, its width at 1em] (Archivo 680, -0.035em). The stretch is
 *  chosen so that a name fills its wall at the same height as the others: 18.5% of the width. Only a
 *  very long name is smaller, and a very short one larger. */
const SET: Record<string, [number, number]> = {
  "skill-deck": [121, 5.36],
  "amr-drug-repurposing": [62, 8.09],
  nova: [125, 3.57],
  "snowbros-atlas": [62, 5.41],
  "stc-academy": [83, 5.36],
  "vinnys-atelier": [83, 5.36],
  accounic: [125, 5.39],
  swiftdrop: [120, 5.4],
  "vinnys-vogue": [84, 5.37],
  "ved-exe": [96, 5.37],
};

/** A project's name, as wide as the room it stands in. */
export function RoomName({ slug, ...rest }: { slug: string; "aria-hidden"?: boolean }) {
  const [stretch, ems] = SET[slug];
  return (
    <span className="room-name" {...rest}>
      <span style={{ fontStretch: `${stretch}%`, "--ems": ems } as React.CSSProperties}>{getFiling(slug)!.title}</span>
    </span>
  );
}
