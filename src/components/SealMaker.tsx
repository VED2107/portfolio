"use client";
import { useEffect, useId, useRef, useState } from "react";
import { sealOf } from "@/lib/seal";
import { MAX_NAME, setVisitorName, useVisitorName } from "@/lib/visitor";
import { Seal } from "./Seal";

const FALLBACK = "Ved Chauhan";

/**
 * "Same input in, same result out", with the visitor as the input. Their name becomes a seal in
 * the shape of Ved's mark. The link carries the name in the URL fragment, which browsers never
 * send to a server, so the other machine has to work the seal out for itself.
 */
export function SealMaker() {
  const id = useId();
  const typed = useVisitorName();
  const name = typed.trim() || FALLBACK;
  const { hash } = sealOf(name);
  const art = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState<"" | "Link copied" | "Couldn't copy the link">("");

  useEffect(() => {
    function fromLink() {
      const m = /^#seal=(.+)$/.exec(location.hash);
      if (!m) return;
      try {
        setVisitorName(decodeURIComponent(m[1]));
      } catch {
        return; // a malformed link draws nothing new
      }
      document.getElementById("method")?.scrollIntoView();
    }
    fromLink();
    window.addEventListener("hashchange", fromLink);
    return () => window.removeEventListener("hashchange", fromLink);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(""), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${location.origin}/#seal=${encodeURIComponent(name)}`);
      setCopied("Link copied");
    } catch {
      setCopied("Couldn't copy the link");
    }
  }

  function save() {
    const svg = art.current?.querySelector("svg");
    if (!svg) return;
    const copy = svg.cloneNode(true) as SVGSVGElement;
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copy.setAttribute("color", "#242422");
    copy.querySelector("circle")?.setAttribute("fill", "#d94b2b");
    copy.querySelector("text")?.setAttribute("style", "font: italic 104px 'Instrument Serif', Georgia, serif");
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `seal-${hash}.svg`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="maker">
      <div className="maker-form">
        <label htmlFor={id} className="t-meta">
          Your name
        </label>
        <input id={id} className="maker-input" value={typed} placeholder={FALLBACK} onChange={(e) => setVisitorName(e.target.value)} spellCheck={false} autoComplete="off" maxLength={MAX_NAME} />
        <p className="t-body maker-how">
          It becomes 64 bits, and the bits become a ring: a long tick for 1, a short one for 0. The same name draws the same seal on any machine, today or in ten years.
        </p>
        <p className="maker-hash">
          <span className="t-meta">64 bits</span> <code>{hash}</code>
        </p>
        <div className="maker-actions">
          <button type="button" className="ctrl" onClick={copyLink}>
            {copied || "Copy its link"}
          </button>
          <button type="button" className="ctrl" onClick={save}>
            Save the SVG
          </button>
          <span className="sr-only" role="status">
            {copied}
          </span>
        </div>
        <p className="t-small maker-note">Send the link to someone. Their browser gets only the name, and has to arrive at the same seal by itself.</p>
      </div>
      <div className="maker-art" ref={art}>
        <Seal name={name} title={`The seal of ${name}`} />
      </div>
    </div>
  );
}
