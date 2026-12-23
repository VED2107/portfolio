"use client";
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./icons";

/**
 * A short, silent recording of a real screen. It downloads and plays only while it is in view,
 * stops when the tab is hidden, and never starts by itself with reduced motion or data saving.
 */
export function Loop({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    wanted.current = !saver && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    const sync = () => {
      if (seen && !document.hidden && wanted.current) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  function toggle(e: React.MouseEvent) {
    // The cover can sit inside a card that is a link; the button only means the recording.
    e.preventDefault();
    e.stopPropagation();
    const v = video.current!;
    wanted.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <>
      <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className="ctrl loop-btn" onClick={toggle} aria-label={playing ? "Pause the recording" : "Play the recording"}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </>
  );
}
