import Link from "next/link";
import { CONFIRMED, NOW, SITE, STATUS, formatDate } from "@/lib/content";
import { CopyEmail, MAILTO, STUDIO_MAILTO } from "./CopyEmail";
import { FooterSeals } from "./FooterSeals";

export function Footer() {
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="wrap">
        <div className="footer-top">
          <h2 id="footer-title" className="t-display">
            Have something worth <em className="serif">building</em>?
          </h2>
          <FooterSeals />
        </div>
        <p className="t-lead footer-status">{STATUS}</p>
        <div className="footer-mail">
          <a href={MAILTO} className="arrow-link">
            <span className="label">{SITE.email}</span>
          </a>
          <CopyEmail />
        </div>

        <div className="footer-grid">
          <section aria-labelledby="now-title">
            <h3 id="now-title" className="t-meta">
              Now, updated <time dateTime={CONFIRMED}>{formatDate(CONFIRMED)}</time>
            </h3>
            <dl className="now">
              {NOW.rows.map((r) => (
                <div key={r.what}>
                  <dt>{r.verb}</dt>
                  <dd>
                    {r.href ? (
                      <Link href={r.href} className="link">
                        {r.what}
                      </Link>
                    ) : (
                      r.what
                    )}
                    <span className="t-small">{r.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <nav aria-labelledby="site-links">
            <h3 id="site-links" className="t-meta">
              Site
            </h3>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/#work">Work</Link>
              </li>
              <li>
                <Link href="/#recognition">Awards</Link>
              </li>
              <li>
                <Link href="/#experiments">Side builds</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <a href={SITE.resume}>Résumé (PDF)</a>
              </li>
            </ul>
          </nav>
          <nav aria-labelledby="elsewhere">
            <h3 id="elsewhere" className="t-meta">
              Elsewhere
            </h3>
            <ul>
              <li>
                <a href={SITE.github} rel="noopener">
                  GitHub
                </a>
              </li>
              <li>
                <a href={SITE.linkedin} rel="noopener">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={SITE.studioUrl} rel="noopener">
                  SNOWBROS
                </a>
              </li>
              <li>
                <a href={STUDIO_MAILTO}>Studio email</a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer-base">
          <span>© 2026 Ved S. Chauhan</span>
          <span>
            {SITE.location}
          </span>
          <span>No trackers. No cookies.</span>
        </div>
        <div className="wordmark" aria-hidden>
          <p>Ved Chauhan</p>
        </div>
      </div>
    </footer>
  );
}
