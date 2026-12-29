import Link from "next/link";
import { ViewTransition } from "react";
import { getFiling, storyOf } from "@/lib/content";
import { COVERS, CoverArt } from "./Cover";
import { Notes } from "./Notes";
import { ProjectLogo } from "./ProjectLogo";
import { RoomName } from "./RoomName";

/**
 * One project: its cover, then what it is and what it took. The heading link stretches over the
 * whole card, so the card has one name and one tab stop, and controls on a cover stay usable.
 */
export function Feature({ slug, layout, preload, hint, sizes }: { slug: string; layout: "full" | "screen" | "side" | "tall" | "drop"; preload?: boolean; hint?: React.ReactNode; sizes?: string }) {
  const f = getFiling(slug)!;
  const s = storyOf(slug);
  return (
    <article className={`feature feature-${layout}`}>
      {(layout === "tall" || layout === "drop") && <RoomName slug={slug} aria-hidden />}
      <div className="feature-hold">
        <div className="feature-art">
          <ViewTransition name={`cover-${slug}`} share="cover-morph" default="none">
            {COVERS[slug]?.kind === "ring" || COVERS[slug]?.kind === "reel" ? (
              // These covers answer the pointer, so they carry the link themselves; the heading is the keyboard's way in.
              <Link href={`/work/${slug}`} className="cover-clip art-link" tabIndex={-1}>
                <CoverArt slug={slug} preload={preload} sizes={sizes} />
              </Link>
            ) : (
              <div className="cover-clip">
                <CoverArt slug={slug} preload={preload} sizes={sizes} />
              </div>
            )}
          </ViewTransition>
          <Notes slug={slug} />
        </div>
      </div>
      <div className="caption">
        <ProjectLogo slug={slug} size={88} />
        <h3 className="caption-headline">
          <Link href={`/work/${slug}`} className="feature-link" aria-label={`${s.headline}. ${f.title}`}>
            {s.headline}.{" "}
            <span className="ar" aria-hidden>
              →
            </span>
          </Link>
        </h3>
        <div className="caption-meta">
          <p>{s.benefit}</p>
          <p className="t-meta">{f.stack.slice(0, 4).join(", ")}</p>
          {hint && <p className="t-meta caption-hint">{hint}</p>}
        </div>
      </div>
    </article>
  );
}
