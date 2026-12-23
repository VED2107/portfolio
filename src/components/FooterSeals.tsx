"use client";
import Link from "next/link";
import { useVisitorName } from "@/lib/visitor";
import { Seal } from "./Seal";
import { Mark } from "./icons";

/** Ved's mark, and beside it the visitor's own seal once they have made one. */
export function FooterSeals() {
  const name = useVisitorName().trim();
  return (
    <div className="footer-seals">
      <Mark className="footer-mark" title="Ved Chauhan" />
      {name ? (
        <Seal name={name} className="footer-mark" title={`The seal of ${name}`} />
      ) : (
        <Link href="/#method" className="link t-small">
          Make yours
        </Link>
      )}
    </div>
  );
}
