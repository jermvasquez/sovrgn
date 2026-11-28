import { footerTagline, placeholders } from "@/lib/copy";
import { storeLinkLabel, storeUrl } from "@/lib/config";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="footer-tagline">{footerTagline}</p>
        <p className="form-note">{placeholders.instagram}</p>
        <p className="form-note">{placeholders.contact}</p>
        <p className="form-note">{placeholders.privacy}</p>
        {storeUrl ? (
          <a className="store-link" href={storeUrl}>
            {storeLinkLabel}
          </a>
        ) : null}
        <p className="legal">© 2026 SOVRGN</p>
      </div>
    </footer>
  );
}
