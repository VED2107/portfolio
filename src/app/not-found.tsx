import Link from "next/link";
import { Mark } from "@/components/icons";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="wrap lost">
      {/* the point has rolled out of the ring and off along the floor */}
      <Mark className="lost-mark" />
      <h1 className="t-display">
        Nothing at this address. The <em className="serif">point</em> has rolled away.
      </h1>
      <div className="intro-actions">
        <Link href="/" className="arrow-link">
          <span className="label">Go to the homepage</span> <span className="ar">→</span>
        </Link>
        <Link href="/about#shipped" className="arrow-link">
          <span className="label">See everything shipped</span> <span className="ar">→</span>
        </Link>
      </div>
    </main>
  );
}
