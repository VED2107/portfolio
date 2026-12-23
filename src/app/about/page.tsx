import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Honors } from "@/components/Honors";
import { ABOUT, DISCOGRAPHY, EDUCATION, PHOTOS, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Ved S. Chauhan: computer engineering student at Ganpat University, founder of SNOWBROS, and the person behind its software.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <main id="main">
      <section className="wrap about-top" aria-labelledby="about-h">
        <h1 id="about-h" className="t-display">
          Based in Patan, Gujarat. Studying computer engineering at Ganpat University. Running SNOWBROS on the side, and sometimes the other way <em className="serif">round</em>.
        </h1>
        <figure>
          <ViewTransition name="ved-photo" share="photo-morph" default="none">
            <Image src={PHOTOS.portrait.src} alt={PHOTOS.portrait.alt} width={PHOTOS.portrait.w} height={PHOTOS.portrait.h} preload sizes="(max-width: 860px) 70vw, 30vw" />
          </ViewTransition>
        </figure>
      </section>

      {/* framed like the films: a 2.39:1 picture with its line in the bar below, where subtitles go */}
      <figure className="scope">
        <Image src={PHOTOS.dunesWide.src} alt={PHOTOS.dunesWide.alt} width={PHOTOS.dunesWide.w} height={PHOTOS.dunesWide.h} sizes="100vw" />
        <figcaption>
          I build for people who will notice when it breaks, and I would rather they <em className="serif">never</em> have to.
        </figcaption>
      </figure>

      <section className="wrap about-row" aria-labelledby="story-h">
        <h2 id="story-h" className="t-h2">
          The story so far
        </h2>
        <div>
          <div className="t-lead prose">
            <p>
              I study computer engineering at U.V. Patel College of Engineering, Ganpat University, class of 2028. The coursework is the foundation: data structures, operating systems, databases, algorithms. Almost everything on this site was built alongside it.
            </p>
            <p>
              {ABOUT.statement.replace("I started SNOWBROS", "In February 2026 I started SNOWBROS")} The first clients were a family bridal boutique, then a tuition academy teaching two boards and two entrance exams. The boutique now bills its customers on a till I built, online or off.
            </p>
            <p>
              Alongside client work I build my own products. Atlas is a static analyzer in Rust, published to npm and crates.io. NOVA is a media player that only shows what its engine confirms. SwiftDrop moves files across a room instead of around the internet.
            </p>
            <p>
              In October 2026 two things landed in the same month. The research software I co-led with Yash Prajapati for a pharmacy college earned a letter of appreciation, and an AI project on human activity recognition took first rank at Ganpat University&apos;s Research Conclave.
            </p>
            <p>{ABOUT.body[1]}</p>
            <p>
              The rule I keep coming back to is my own: <strong>{ABOUT.principle}</strong> It is why every number on this site comes with its source.
            </p>
            <p>Away from the keyboard it&apos;s photography, filmmaking, cinema and games, and travel when I can. Some of that leaks into the work: NOVA exists because I care how a film plays.</p>
          </div>
        </div>
      </section>

      <section className="wrap about-pics" aria-label="Photographs">
        {[PHOTOS.dubai, PHOTOS.letter].map((p) => (
          <figure key={p.src}>
            <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 860px) 100vw, 50vw" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className="wrap about-row" aria-labelledby="exp-h">
        <h2 id="exp-h" className="t-h2">
          Experience and education
        </h2>
        <ul className="rows">
          <li>
            <h3 className="t-h3">Founder and software engineer, SNOWBROS</h3>
            <p className="t-body">
              An independent software studio. Client work and products, end to end: data models, APIs, interfaces, native apps and their release pipelines.{" "}
              <a href={SITE.studioUrl} className="link" rel="noopener">
                snowbros.me
              </a>
            </p>
            <span className="t-meta">Feb 2026 to now</span>
          </li>
          <li>
            <h3 className="t-h3">{EDUCATION.degree}</h3>
            <p className="t-body">
              {EDUCATION.school}. {EDUCATION.coursework}
            </p>
            <span className="t-meta">{EDUCATION.when}</span>
          </li>
          <li>
            <h3 className="t-h3">Student member, IEEE GUNI Student Branch</h3>
            <p className="t-body">A membership, not a position.</p>
            <span className="t-meta">Jul 2024 to now</span>
          </li>
        </ul>
      </section>

      <Honors />

      <section className="wrap about-row" aria-labelledby="ship-h">
        <h2 id="ship-h" className="t-h2">
          Shipped, in order
        </h2>
        <ol className="rows">
          {DISCOGRAPHY.map((d) => (
            <li key={d.title + d.when}>
              <h3 className="t-h3">
                {d.slug ? (
                  <Link href={`/work/${d.slug}`} className="link">
                    {d.title}
                  </Link>
                ) : d.href ? (
                  <a href={d.href} className="link" rel="noopener">
                    {d.title}
                  </a>
                ) : (
                  d.title
                )}
              </h3>
              <p className="t-body">{d.what}</p>
              <span className="t-meta">{d.when}</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
