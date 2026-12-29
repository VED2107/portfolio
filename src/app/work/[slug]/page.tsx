import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { AtlasRing } from "@/components/AtlasRing";
import { COVERS, CoverArt } from "@/components/Cover";
import { Dial } from "@/components/Dial";
import { ProjectLogo } from "@/components/ProjectLogo";
import { RoomName } from "@/components/RoomName";
import { Words } from "@/components/Words";
import { Toc, TocMobile, type TocItem } from "@/components/Toc";
import { Zoom } from "@/components/Zoom";
import { FILINGS, SITE, getFiling, linksOf, nextAfter, plain, slugify, storyOf } from "@/lib/content";
import type { Figure } from "@/lib/work";

export function generateStaticParams() {
  return FILINGS.map((f) => ({ slug: f.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const f = getFiling(slug);
  if (!f) notFound();
  const s = storyOf(slug);
  const image = `/api/og?slug=${encodeURIComponent(f.slug)}`;
  return {
    title: `${f.title}: ${s.headline}`,
    description: f.short,
    alternates: { canonical: `/work/${f.slug}` },
    openGraph: { type: "article", url: `/work/${f.slug}`, title: `${f.title}: ${s.headline}`, description: f.short, images: [{ url: image, width: 1200, height: 630, alt: f.title }] },
    twitter: { card: "summary_large_image", title: f.title, description: f.short, images: [image] },
  };
}

/** Accounic: one schema, three clients. Drawn from the README's description, nothing added. */
function AccounicArch() {
  const clients = ["Web · Next.js", "Android · Flutter", "Windows · Flutter"];
  return (
    <div className="arch" aria-hidden>
      <svg viewBox="0 0 900 360" role="presentation" fontFamily="var(--font-mono)" fontSize="15">
        {clients.map((c, i) => (
          <g key={c} transform={`translate(${40 + i * 290} 30)`}>
            <rect width="240" height="56" rx="10" fill="var(--canvas)" stroke="var(--line)" />
            <text x="120" y="34" textAnchor="middle" fill="var(--ink)">
              {c}
            </text>
            <path d={`M120 56 V 128`} stroke="var(--ink-3)" strokeDasharray="4 5" />
          </g>
        ))}
        <text x="450" y="128" textAnchor="middle" fill="var(--ink-2)" fontSize="13">
          user&apos;s JWT · validated RPCs · read-only views
        </text>
        <rect x="40" y="160" width="820" height="170" rx="14" fill="var(--canvas)" stroke="var(--ink)" />
        <text x="70" y="198" fill="var(--ink)" fontSize="16">
          PostgreSQL · Supabase
        </text>
        {["person_balances", "owner_summary", "FIFO settlement", "integer minor units", "forced row-level security"].map((t, i) => (
          <g key={t} transform={`translate(${70 + (i % 3) * 262} ${222 + Math.floor(i / 3) * 52})`}>
            <rect width="244" height="38" rx="8" fill="var(--panel)" />
            <text x="14" y="25" fill="var(--ink-2)" fontSize="14">
              {t}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function FigureBlock({ fig }: { fig: Figure }) {
  if (fig.kind === "image") return <Zoom img={fig.img} caption={fig.caption} callouts={fig.callouts} />;
  if (fig.kind === "code")
    return (
      <figure className="wide-figure">
        <div className="code-head">
          <span className="t-meta">{fig.title}</span>
          {fig.lang !== "text" && <span className="t-meta">{fig.lang}</span>}
        </div>
        <pre className="code" tabIndex={0} aria-label={`${fig.title}, code`}>
          {fig.code}
        </pre>
        <figcaption>{fig.caption}</figcaption>
      </figure>
    );
  return (
    <figure className="wide-figure">
      {fig.drawing === "accounic-arch" ? (
        <AccounicArch />
      ) : (
        <div className="cover cover-ring" style={{ background: COVERS["snowbros-atlas"].field }}>
          <AtlasRing />
        </div>
      )}
      <figcaption>{fig.caption}</figcaption>
    </figure>
  );
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const f = getFiling(slug);
  if (!f) notFound();
  const s = storyOf(slug);
  const next = nextAfter(slug);
  const ns = storyOf(next.slug);
  const { live, source } = linksOf(f);
  const art = slug in COVERS;
  const figures = f.figures;

  const toc: TocItem[] = [
    { id: "problem", label: "The problem" },
    ...(figures.length ? [{ id: "evidence", label: "The product" }] : []),
    { id: "decisions", label: "Decisions" },
    { id: "outcomes", label: "Outcomes" },
    { id: "limits", label: "Limits" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: f.title,
    headline: s.headline,
    description: f.short,
    author: { "@type": "Person", name: SITE.person, url: SITE.url },
    url: `${SITE.url}/work/${f.slug}`,
  };

  return (
    <main id="main">
      <article>
        <div className="room case-room" data-room={slug}>
          {/* ------------------------------------------------------------ opening */}
          <header className="wrap case-open">
            <div>
              <p className="case-name">
                <RoomName slug={slug} />
              </p>
              <div className="case-title">
                <p className="ident">{s.category}</p>
                <ProjectLogo slug={slug} size={360} />
                <h1 className="t-display">
                  <Words>{s.headline}</Words>
                </h1>
                <p className="t-lead case-abstract">{f.abstract}</p>
              </div>
              <dl className="facts">
                <div>
                  <dt className="t-meta">Role</dt>
                  <dd>{f.role}</dd>
                </div>
                <div>
                  <dt className="t-meta">People</dt>
                  {s.team.map((t) => (
                    <dd key={t}>{t}</dd>
                  ))}
                </div>
                <div>
                  <dt className="t-meta">When</dt>
                  <dd>{s.period}</dd>
                  <dd className="t-small">{f.status}</dd>
                </div>
                <div>
                  <dt className="t-meta">Built with</dt>
                  <dd>{f.stack.join(", ")}</dd>
                </div>
              </dl>
              {(live.length > 0 || source.length > 0) && (
                <div className="intro-actions">
                  {[...live, ...source].map((l) => (
                    <a key={l.href} href={l.href} className="arrow-link" rel="noopener">
                      <span className="label">{l.label}</span> <span className="ar up">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </header>

          {/* ------------------------------------------------------------ lead image */}
          <div className="wrap case-hero">
            <ViewTransition name={`cover-${slug}`} share="cover-morph" default="none">
              <div className="cover-clip">
                {art ? <CoverArt slug={slug} wide preload /> : f.plate && <Image src={f.plate.src} alt={f.plate.alt} width={f.plate.w} height={f.plate.h} preload sizes="(max-width: 1440px) 100vw, 1376px" quality={90} />}
              </div>
            </ViewTransition>
          </div>
        </div>

        {/* ------------------------------------------------------------ body */}
        <div className="case-body">
          <Toc items={toc} />
          <div className="case-main">
            <div className="wrap">
              <TocMobile items={toc} />
              <section id="problem" className="chapter case-problem" aria-labelledby="problem-h">
                <h2 id="problem-h" className="t-h2">
                  The problem
                </h2>
                <p className="t-display t-read">
                  <Words>{f.short}</Words>
                </p>
                <p className="t-lead">{f.background}</p>
              </section>

              {figures.length > 0 && (
                <section id="evidence" className="chapter" aria-labelledby="evidence-h">
                  <h2 id="evidence-h" className="t-h2">
                    The product
                  </h2>
                  <p className="t-body">Real captures and the code that matters, captioned. Screens open full size.</p>
                  <div className="case-figures">
                    {figures.map((fig, i) => (
                      <FigureBlock key={i} fig={fig} />
                    ))}
                  </div>
                </section>
              )}
            </div>

            <section id="decisions" className="room decide" data-room={slug} aria-labelledby="decisions-h">
              <div className="wrap">
                <h2 id="decisions-h" className="t-display t-big t-rise">
                  <Words>Decisions</Words>
                </h2>
                <p className="t-lead">The choices that shaped it, and what each one costs.</p>
                <div className="decide-grid">
                  <Dial count={f.decisions.length} />
                  <div>
                    {f.decisions.map((d) => (
                      <div key={d.title} id={slugify(d.title)} className="decision">
                        <h3>{d.title}</h3>
                        <p className="t-lead">{d.body}</p>
                        {d.code && (
                          <details className="more-code">
                            <summary>
                              Show the output <span aria-hidden>↓</span>
                            </summary>
                            <pre className="code" tabIndex={0}>
                              {d.code.code}
                            </pre>
                          </details>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <div className="wrap case-end">
              <section id="outcomes" className="chapter" aria-labelledby="outcomes-h">
                <h2 id="outcomes-h" className="t-h2">
                  Outcomes
                </h2>
                <dl className="outcomes">
                  {f.facts.map((x) => (
                    <div key={x.label} className="outcome" style={{ "--n": x.value.length } as React.CSSProperties}>
                      <dt className="outcome-v">{x.value}</dt>
                      <dd className="outcome-l">{x.label}</dd>
                    </div>
                  ))}
                </dl>
                <p className="source-note">Source: {s.source}</p>
                <div className="case-split">
                  <h3 className="t-h2">What it holds to</h3>
                  <ul className="limits">
                    {f.claims.map((c) => (
                      <li key={c}>{plain(c)}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section id="limits" className="chapter case-split" aria-labelledby="limits-h">
                <h2 id="limits-h" className="t-h2">
                  Limits and open questions
                </h2>
                <div>
                  <ul className="limits">
                    {s.limits.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <p className="t-body">
                    Questions about this one?{" "}
                    <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(f.title)}`} className="link">
                      Write to me
                    </a>
                    .
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------ next */}
        <div className="room" data-room={next.slug}>
          <nav className="wrap case-next" aria-label="Next project">
            <Link href={`/work/${next.slug}`} className="next-link">
              <span className="next-text">
                <span className="t-meta">Next project</span>
                <RoomName slug={next.slug} />
                <span className="t-h2">
                  {ns.headline}.{" "}
                  <span className="ar" aria-hidden>
                    →
                  </span>
                </span>
              </span>
            </Link>
          </nav>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </main>
  );
}
