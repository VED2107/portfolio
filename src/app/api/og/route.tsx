import { ImageResponse } from "next/og";
import { STORIES } from "@/lib/content";
import { getFiling } from "@/lib/work";

export const runtime = "edge";

// Share card: one ink on near-white, big quiet type, and a mark: Ved's own for the site,
// the product's own logo for a project.
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug");
  const f = slug ? getFiling(slug) : undefined;
  const story = slug ? STORIES[slug] : undefined;
  const kicker = f ? f.title : "Ved Chauhan";
  const title = story ? story.headline : "I build software for real people, real work, and the details that matter.";
  const foot = f ? (story?.category ?? f.field) : "Software engineer · Founder of SNOWBROS · Patan, Gujarat, India";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fcfcfa", color: "#242422", padding: "64px 72px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 30 }}>{kicker}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: title.length > 50 ? 60 : 72, lineHeight: 1.06, letterSpacing: -3, width: 690 }}>{title}</div>
          {f && f.slug !== "ved-exe" ? (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn by satori, not a page
            <img src={new URL(`/logo/${f.slug}.png`, req.url).href} width={300} height={300} style={{ borderRadius: 66 }} />
          ) : (
            <svg width="330" height="330" viewBox="0 0 256 256" fill="none">
              <path fill="#242422" d="M218.07 76 A104 104 0 1 0 218.07 180 L199.01 169 A82 82 0 1 1 199.01 87 Z M81.33 79 L104.74 79 L128 142.9 L151.26 79 L174.67 79 L139 177 L117 177 Z" />
              <circle cx="221" cy="128" r="12" fill="#d94b2b" />
            </svg>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#62625d" }}>
          <span>{foot}</span>
          <span>ved.snowbros.me</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
