import Image from "next/image";
import Link from "next/link";
import { Experiments } from "@/components/Experiments";
import { Feature } from "@/components/Feature";
import { Honors } from "@/components/Honors";
import { Lens } from "@/components/Lens";
import { Opening } from "@/components/Opening";
import { ProjectLogo } from "@/components/ProjectLogo";
import { SealMaker } from "@/components/SealMaker";
import { Words } from "@/components/Words";
import { CLOSING, NEWEST, EXPERIMENTS, PAIRED, PRINCIPLES, SITE, getFiling, storyOf } from "@/lib/content";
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
      <Opening>
        <section className="wrap intro" aria-labelledby="hello">
          <div className="intro-text">
            <h1 id="hello" className="t-intro">
              <span className="soft">
                <Words>Hey, I&apos;m Ved.</Words>
              </span>{" "}
              <Words from={3} end={<><em className="serif">matter</em>.</>}>I build software for real people, real work, and the details that</Words>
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
      </Opening>

      {/* ---------------------------------------------------------------- selected work */}
      <section id="work" className="work" aria-labelledby="work-title">
        <h2 id="work-title" className="sr-only">
          Selected work
        </h2>
        <div className="room" data-room="amr-drug-repurposing">
          <div className="wrap">
            <Feature slug="amr-drug-repurposing" layout="full" />
          </div>
        </div>
        <Feature slug="nova" layout="screen" hint="Scroll, or move across the film, to seek" sizes="100vw" />
        <div className="room" data-room="snowbros-atlas">
          <div className="wrap">
            <Feature slug="snowbros-atlas" layout="side" hint={
                <>
                  This website, as Atlas sees it: {graph.nodes.length} files and packages, {graph.edges.length} imports, health {graph.health}/100. <span className="fine-only">Point at a name.</span>
                </>
              } />
          </div>
          {/* STC's own steps, and the ball that climbs them */}
          <div className="stairs" aria-hidden>
            <i />
            <i />
            <i />
            <i />
            <i />
            <b />
          </div>
        </div>
        <div className="room" data-room="stc-academy">
          <div className="wrap">
            <Feature slug="stc-academy" layout="full" />
          </div>
        </div>
        <div className="room" data-room={PAIRED[0]}>
          <div className="wrap pair">
            <Feature slug={PAIRED[0]} layout="tall" sizes={HALF} />
            <Feature slug={PAIRED[1]} layout="drop" sizes={HALF} />
          </div>
        </div>
        <div className="room" data-room={NEWEST}>
          <div className="wrap">
            <Feature slug={NEWEST} layout="full" />
          </div>
        </div>
        <div className="room" data-room={CLOSING}>
          {/* files crossing the room, in the colours SwiftDrop gives them */}
          <div className="beads" aria-hidden>
            {["#f2b35e", "#8fd3a8", "#f2a0c8", "#f08a4b", "#6aa5dc", "#f2b35e", "#8fd3a8"].map((c, i) => (
              <i key={i} style={{ background: c, "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <div className="wrap">
            <Feature slug={CLOSING} layout="full" />
          </div>
        </div>

        {/* the two not shown above; the complete list lives on the About page */}
        <div className="wrap more">
          <Link href="/work/vinnys-vogue" className="card more-vogue room" data-room="vinnys-vogue">
            <ProjectLogo slug="vinnys-vogue" size={96} />
            <h3 className="t-h2">{getFiling("vinnys-vogue")!.title}</h3>
            <p className="t-body">{storyOf("vinnys-vogue").headline}.</p>
            <span className="more-shot">
              <Image src="/work/vogue-home.webp" alt="" fill sizes="(max-width: 860px) 100vw, 60vw" />
            </span>
          </Link>
          <Link href="/work/ved-exe" className="card more-site">
            <h3 className="t-h2">{getFiling("ved-exe")!.title}</h3>
            <p className="t-body">{storyOf("ved-exe").headline}.</p>
            <ProjectLogo slug="ved-exe" size={96} />
          </Link>
          <Link href="/about#shipped" className="arrow-link">
            <span className="label">Everything shipped, in order</span> <span className="ar">→</span>
          </Link>
        </div>
      </section>

      <Honors />

      {/* ---------------------------------------------------------------- method */}
      <section id="method" className="method" aria-labelledby="method-title">
        <div className="wrap">
          <h2 id="method-title" className="t-display t-read">
            <Words>Same input in, same result out.</Words>{" "}
            <span className="soft">
              <Words from={6}>Accuracy over quantity.</Words>
            </span>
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
              Side builds, a studio site, a microcontroller, et cetera.
            </h2>
          }
        />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </main>
  );
}
