import Image from "next/image";
import MobileMenu from "./mobile-menu";

export default function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="header-shell">
        <div className="site-header page-width">
          <a className="brand" href="/" aria-label="Diboruwa Drone home">
            <Image
              src="/logo.png"
              alt="Diboruwa"
              width={220}
              height={114}
              priority
            />
          </a>
          <nav className="header-nav" aria-label="Main navigation">
            <a href="/who-we-serve">Who we serve</a>
            <a href="/about">About us</a>
            <a href="/careers">Careers</a>
            <a href="/contact">Contact</a>
          </nav>
          <a className="button button-small" href="/early-access">
            Get early access <span aria-hidden="true">↗</span>
          </a>
          <MobileMenu />
        </div>
      </header>
    </>
  );
}
