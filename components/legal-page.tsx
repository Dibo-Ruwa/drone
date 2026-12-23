import type { ReactNode } from "react";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

type LegalPageProps = {
  title: string;
  lastUpdated?: string;
  summary: string;
  children: ReactNode;
};

export default function LegalPage({
  title,
  lastUpdated = "November 28, 2026",
  summary,
  children,
}: LegalPageProps) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="legal-page-section">
          <div className="page-width legal-page">
            <header className="legal-page-header">
              <h1 id="legal-page-title">{title}</h1>
              <p className="legal-page-summary">{summary}</p>
              <p className="legal-page-updated">
                Last updated: {lastUpdated}
              </p>
            </header>
            <article aria-labelledby="legal-page-title" className="legal-document">
              {children}
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
