import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { MarkClock } from "@/components/Clock";
import { Words } from "@/components/Words";
import { ABOUT, DISCOGRAPHY, EDUCATION, PHOTOS, SITE, getFiling } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Ved S. Chauhan: computer engineering student at Ganpat University, founder of SNOWBROS, and the person behind its software.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <main id="main">
      <section className="about-top" aria-labelledby="about-h">
        <h1 id="about-h" className="t-display">
          <Words end={<><em>round</em>.</>}>Based in Patan, Gujarat. Studying computer engineering at Ganpat University. Running SNOWBROS on the side, and sometimes the other way</Words>
        </h1>
        <figure>
          <ViewTransition name="ved-photo" share="photo-morph" default="none">
            <Image src={PHOTOS.portrait.src} alt={PHOTOS.portrait.alt} width={PHOTOS.portrait.w} height={PHOTOS.portrait.h} preload sizes="(max-width: 860px) 100vw, 42vw" />
          </ViewTransition>
          <span className="about-ring" aria-hidden />
        </figure>
      </section>

      {/* the red point of the mark is the sun in this photograph; scrolling opens it into the whole horizon */}
      <div className="horizon">
        <figure className="scope">
          <Image src={PHOTOS.dunesWide.src} alt={PHOTOS.dunesWide.alt} width={PHOTOS.dunesWide.w} height={PHOTOS.dunesWide.h} sizes="(max-width: 860px) 200vw, 100vw" />
          <figcaption>
            <Words>I build for people who will notice when it breaks, and I would rather they never have to.</Words>
          </figcaption>
        </figure>
      </div>

      <section className="wrap about-story" aria-labelledby="story-h">
        <h2 id="story-h" className="t-display t-big t-rise">
          <Words>The story so far</Words>
        </h2>
        <div className="story-pics">
          {[PHOTOS.letter, PHOTOS.dubai].map((p) => (
            <figure key={p.src}>
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 860px) 100vw, 60vw" />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div>
          <div className="prose story-text">
            <p>
              I study computer engineering at U.V. Patel College of Engineering, Ganpat University, class of 2028. The coursework is the foundation: data structures, operating systems, databases, algorithms. Almost everything on this site was built alongside it.
            </p>
            <p>
              {ABOUT.statement.replace("I started SNOWBROS", "In February 2026 I started SNOWBROS")} The first clients were a family bridal boutique, then a tuition academy teaching two boards and two entrance exams. The boutique now bills its customers on a till I built, online or off.
            </p>
            <p>
              In October 2026 two things landed in the same month. The research software I co-led with Yash Prajapati for a pharmacy college earned a letter of appreciation, and an AI project on human activity recognition{" "}
              <Link href="/#recognition" className="link">
                took first rank
              </Link>{" "}
              at Ganpat University&apos;s Research Conclave.
            </p>
            <p>{ABOUT.body[1]}</p>
            <p>Away from the keyboard it&apos;s photography, filmmaking, cinema and games, and travel when I can. Some of that leaks into the work: NOVA exists because I care how a film plays.</p>
          </div>
        </div>
      </section>

      <section className="wrap glance" aria-labelledby="exp-h">
        <h2 id="exp-h" className="sr-only">
          Experience and education
        </h2>
        <div className="card glance-studio">
          <p className="glance-name" aria-hidden>
            SNOWBROS
          </p>
          <h3 className="t-h3">Founder and software engineer</h3>
          <p className="t-body">
            An independent software studio. Data models, APIs, interfaces, native apps and their release pipelines.{" "}
            <a href={SITE.studioUrl} className="link" rel="noopener">
              snowbros.me
            </a>
          </p>
          <p className="t-meta">Feb 2026 to now</p>
        </div>
        <MarkClock />
        <div className="card glance-ieee">
          <h3 className="t-h3">Student member, IEEE GUNI Student Branch</h3>
          <p className="t-body">A membership, not a position.</p>
          <p className="t-meta">Jul 2024 to now</p>
        </div>
        <div className="card glance-study">
          <h3 className="t-h2">{EDUCATION.degree}</h3>
          <p className="t-body">
            {EDUCATION.school}. {EDUCATION.coursework}
          </p>
          <p className="t-meta">{EDUCATION.when}</p>
        </div>
      </section>

      <section id="shipped" className="wrap about-ship" aria-labelledby="ship-h">
        <h2 id="ship-h" className="t-display t-big t-rise">
          <Words>Shipped, in order</Words>
        </h2>
        <ol className="ship">
          {DISCOGRAPHY.map((d) => {
            const plate = d.slug && getFiling(d.slug)?.plate;
            return (
              <li key={d.title + d.when} className="index-row">
                <span className="room ship-flood" data-room={d.slug} aria-hidden />
                <span className="room ship-point" data-room={d.slug} aria-hidden />
                <h3>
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
                {plate && (
                  <span className="index-peek" aria-hidden>
                    <Image src={plate.src} alt="" fill sizes="(max-width: 760px) 100vw, 34vw" />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
