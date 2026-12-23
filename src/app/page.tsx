import Link from "next/link";
import { Experiments } from "@/components/Experiments";
import { Feature } from "@/components/Feature";
import { Honors } from "@/components/Honors";
import { Lens } from "@/components/Lens";
import { ProjectLogo } from "@/components/ProjectLogo";
import { SealMaker } from "@/components/SealMaker";
import { CLOSING, EXPERIMENTS, PAIRED, PRINCIPLES, READING_ORDER, SITE, getFiling, storyOf } from "@/lib/content";
import graph from "@/lib/atlas-graph.json";

const HALF = "(max-width: 760px) 100vw, 50vw";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.person,
    url: SITE.url,
    jobTitle: "Software engineer",
    worksFor: { "@type": "Organization", name: SITE.studio, url: SITE.studioUrl },
    address: { "@type": "PostalAddress", addressLocality: "Patan", addressRegion: "Gujarat", addressCountry: "IN" },
    sameAs: [SITE.github, SITE.linkedin],
  };

  return (
    <main id="main">
      {/* ---------------------------------------------------------------- intro */}
      <section className="wrap intro" aria-labelledby="hello">
        <div className="intro-text">
          <h1 id="hello" className="t-intro">
            <span className="soft">Hey, I&apos;m Ved.</span> I build software for real people, real work, and the details that <em className="serif">matter</em>.
          </h1>
          <p className="t-lead intro-sub">Computer engineering student and founder of SNOWBROS, in Patan, Gujarat. Ranked{" "}
            <a href="#recognition" className="link">
              first at Research Conclave 2026
            </a>
            . Off the clock it&apos;s cameras, films and games.
          </p>
          <div className="intro-actions">
            <a href="#work" className="arrow-link">
              <span className="label">Selected work</span> <span className="ar down">↓</span>
            </a>
            <Link href="/about" className="arrow-link">
              <span className="label">About me</span> <span className="ar">→</span>
            </Link>
            <a href={SITE.resume} className="arrow-link">
              <span className="label">Résumé</span> <span className="ar down">↓</span>
            </a>
          </div>
        </div>
        <Lens />
      </section>

      {/* ---------------------------------------------------------------- selected work */}
      <section id="work" className="work" aria-labelledby="work-title">
        <h2 id="work-title" className="sr-only">
          Selected work
        </h2>
        <div className="wrap">
          <Feature slug="amr-drug-repurposing" layout="full" preload />
        </div>
        <Feature slug="nova" layout="screen" hint="Move across the film to seek" sizes="100vw" />
        <div className="wrap">
          <Feature slug="snowbros-atlas" layout="side" hint={
              <>
                This website, as Atlas sees it: {graph.nodes.length} files and packages, {graph.edges.length} imports, health {graph.health}/100. <span className="fine-only">Point at a name.</span>
              </>
            } />
        </div>
        <div className="wrap">
          <Feature slug="stc-academy" layout="full" />
        </div>
        <div className="wrap pair">
          <Feature slug={PAIRED[0]} layout="tall" sizes={HALF} />
          <Feature slug={PAIRED[1]} layout="drop" sizes={HALF} />
        </div>
        <div className="wrap">
          <Feature slug={CLOSING} layout="full" />
        </div>

        <div className="wrap index" id="index">
          <h3 className="t-h2">Every case study</h3>
          <ul>
            {READING_ORDER.map((slug) => {
              const f = getFiling(slug)!;
              return (
                <li key={slug}>
                  <Link href={`/work/${slug}`} className="index-row">
                    <ProjectLogo slug={slug} size={96} />
                    <span className="index-title">{f.title}</span>
                    <span className="index-what">{storyOf(slug).headline}</span>
                    <span className="t-meta">{f.field}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Honors />

      {/* ---------------------------------------------------------------- method */}
      <section id="method" className="method" aria-labelledby="method-title">
        <div className="wrap">
          <h2 id="method-title" className="t-display">
            Same input in, same <em className="serif">result</em> out. <span className="soft">Accuracy over quantity.</span>
          </h2>
          <SealMaker />
          <div className="principles">
            {PRINCIPLES.map((p) => (
              <div key={p.title}>
                <h3 className="t-h3">{p.title}</h3>
                <p className="t-body">{p.body}</p>
                <Link href={p.href} className="arrow-link">
                  <span className="label">{p.link}</span> <span className="ar">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- lab */}
      <section id="experiments" className="lab" aria-labelledby="lab-title">
        <Experiments
          items={EXPERIMENTS}
          head={
            <h2 id="lab-title" className="t-h2">
              Side builds, a studio site, a microcontroller, et <em className="serif">cetera</em>.
            </h2>
          }
        />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </main>
  );
}
