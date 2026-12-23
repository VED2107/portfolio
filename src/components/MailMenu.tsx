import { SITE } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";

/**
 * Email, in the header. The word itself writes to the personal address. Hover, or move keyboard
 * focus into it, and a small panel offers both addresses, each with its own copy button.
 */
export function MailMenu() {
  return (
    <div className="mail-menu">
      <a href={`mailto:${SITE.email}`} className="hd-link">
        Email
      </a>
      <div className="mail-pop" role="group" aria-label="Email addresses">
        <div className="mail-row">
          <span className="mail-kind">Personal</span>
          <a href={`mailto:${SITE.email}`} className="mail-addr">
            {SITE.email}
          </a>
          <CopyEmail address={SITE.email} label="Copy personal email address" />
        </div>
        <div className="mail-row">
          <span className="mail-kind">Studio</span>
          <a href={`mailto:${SITE.studioEmail}`} className="mail-addr">
            {SITE.studioEmail}
          </a>
          <CopyEmail address={SITE.studioEmail} label="Copy studio email address" />
        </div>
      </div>
    </div>
  );
}
