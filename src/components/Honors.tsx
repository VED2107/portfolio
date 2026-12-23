import Link from "next/link";
import { HONORS } from "@/lib/content";
import { Zoom } from "./Zoom";

/**
 * Recognition, with the evidence: the trophy first and large, then every certificate at a size
 * where it can be read. Each one opens full screen.
 */
export function Honors() {
  const [first, ...rest] = HONORS;
  const [trophy, certificate] = first.imgs!;
  return (
    <section id="recognition" className="honors" aria-labelledby="honors-title">
      <div className="wrap">
        <div className="honor-first">
          <div className="honor-text">
            <p className="honor-1" aria-hidden>
              1<em className="serif">st</em>
            </p>
            <h2 id="honors-title" className="t-display">
              {first.title}
            </h2>
            <p className="t-lead">{first.detail}</p>
            <p className="t-meta">
              {first.by}, {first.when}
            </p>
          </div>
          <Zoom img={trophy} caption="The trophy" />
          <Zoom img={certificate} caption="The certificate" />
        </div>
        <ul className="honor-rest">
          {rest.map((h) => (
            <li key={h.id}>
              {h.imgs?.map((i) => (
                <Zoom key={i.src} img={i} />
              ))}
              <div>
                <h3 className="t-h2">{h.title}</h3>
                <p className="t-meta">
                  {h.by}, {h.when}
                </p>
                <p className="t-body">{h.detail}</p>
                {h.href && (
                  <Link href={h.href} className="arrow-link">
                    <span className="label">Read the case study</span> <span className="ar">→</span>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
