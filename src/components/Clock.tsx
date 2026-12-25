"use client";
import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });

/**
 * Ved's mark as a 24-hour clock for India: noon at the top, midnight at the bottom, and the red
 * point is the sun. At 18:00 the mark stands exactly as it does in the header.
 */
export function MarkClock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  const [h, m] = (now || "18:00").split(":").map(Number);
  const hour = h + m / 60;
  const sky = hour < 5 || hour >= 20 ? "night" : hour < 7.5 || hour >= 17 ? "dusk" : "day";
  return (
    <div className="card sky" data-sky={sky}>
      <svg viewBox="0 0 256 256" aria-hidden>
        {Array.from({ length: 24 }, (_, i) => (
          <line key={i} x1="128" y1="3" x2="128" y2={i % 6 ? 8 : 14} transform={`rotate(${i * 15} 128 128)`} />
        ))}
        <g style={{ transform: `rotate(${(hour - 18) * 15}deg)` }}>
          <path fill="currentColor" d="M207.3 82.2 A91.5 91.5 0 1 0 207.3 173.8 L190.5 164.1 A72.2 72.2 0 1 1 190.5 91.9 Z" />
          <circle cx="210" cy="128" r="12" />
        </g>
      </svg>
      <p className="sky-time">{now || "--:--"}</p>
      <h3 className="t-h3">Patan, Gujarat, right now</h3>
      <p className="t-body">Noon is at the top, midnight at the bottom.</p>
    </div>
  );
}
