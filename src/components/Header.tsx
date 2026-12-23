"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { MailMenu } from "./MailMenu";
import { HalfIcon, Mark } from "./icons";

/** Shows every note on every project at once. Off, notes still appear on hover and focus.
 *  The state lives on <html data-notes>, set before paint by the boot script. */
function NotesToggle() {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.setAttribute("aria-pressed", String(document.documentElement.dataset.notes === "on"));
  }, []);
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.notes !== "on";
    if (next) root.dataset.notes = "on";
    else delete root.dataset.notes;
    btn.current?.setAttribute("aria-pressed", String(next));
    try {
      localStorage.setItem("notes", next ? "on" : "off");
    } catch {}
  }
  return (
    <button ref={btn} type="button" className="notes-toggle" aria-pressed="false" onClick={toggle} title="Show Ved's notes on every project">
      <span className="notes-switch" aria-hidden>
        <i />
      </span>
      Notes
    </button>
  );
}

/**
 * The theme arrives as a wave from the button: the browser snapshots the page, then the new theme
 * is revealed through a radial mask with a feathered edge that grows from the button's centre.
 * Without the View Transitions API, or with reduced motion, colours simply settle in place.
 */
function ThemeToggle() {
  const btn = useRef<HTMLButtonElement>(null);
  function toggle() {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#0a0a0a" : "#fcfcfa");
    };
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || typeof document.startViewTransition !== "function") {
      if (!calm) root.classList.add("theme-settle");
      apply();
      window.setTimeout(() => root.classList.remove("theme-settle"), 240);
      return;
    }
    const r = btn.current?.getBoundingClientRect();
    const x = r ? r.left + r.width / 2 : innerWidth;
    const y = r ? r.top + r.height / 2 : 0;
    // Far enough to cover the farthest corner, plus the feathered edge.
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 200;
    root.style.setProperty("--wave-x", `${x}px`);
    root.style.setProperty("--wave-y", `${y}px`);
    root.style.setProperty("--wave-reach", `${reach}px`);
    root.classList.add("theme-wave");
    const t = document.startViewTransition(apply);
    t.finished.finally(() => root.classList.remove("theme-wave"));
  }
  return (
    <button ref={btn} type="button" className="icon-btn theme-btn" onClick={toggle} aria-label="Switch between light and dark theme">
      <HalfIcon />
    </button>
  );
}

export function Header() {
  const path = usePathname();
  const at = (p: string) => (p === "/" ? path === "/" : path.startsWith(p)) || undefined;
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="hd-name" aria-current={path === "/" ? "page" : undefined}>
          <Mark className="hd-mark" />
          <span>
            Ved<span className="hd-last"> Chauhan</span>
          </span>
        </Link>
        <nav className="hd-right" aria-label="Main">
          <Link href="/#work" className="hd-link">
            Work
          </Link>
          <Link href="/#recognition" className="hd-link hd-wide">
            Awards
          </Link>
          <Link href="/about" className="hd-link" aria-current={at("/about") ? "page" : undefined}>
            About
          </Link>
          <MailMenu />
          <NotesToggle />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
