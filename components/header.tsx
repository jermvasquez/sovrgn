import { headerDropLabel } from "@/lib/copy";
import { plainWordmark } from "@/lib/wordmark";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-row">
        <a className="nav-mark" href="#top">
          {plainWordmark}
        </a>
        <a className="header-drop" href="#drop">
          {headerDropLabel}
        </a>
      </div>
    </header>
  );
}
