import type { Metadata } from "next";
import LeadForm from "@/components/lead-form";
import PageIntroHero from "@/components/page-intro-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Get Early Access | Diboruwa Drone Delivery",
  description:
    "Join the Diboruwa early-access waitlist for organizations and businesses exploring drone delivery for hard-to-reach communities.",
};

export default function EarlyAccessPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageIntroHero
          title="Join the delivery waitlist."
          summary="We're hearing from communities, organizations, and local businesses with delivery needs, including in hard-to-reach places. Tell us who you are, where you work, and what needs to be delivered."
          imageSrc="/early-access-diboruwa.jpg"
          imageAlt="Drone delivery opportunity for a community and local organization"
        />

        <section className="page-width lead-layout">
          <aside className="lead-aside">
            <h2>What to share</h2>
            <p>
              Use this form if your organization provides or operates a service
              and is interested in exploring drone delivery. Tell us what your
              service does, where it operates, and any useful context. Submitting
              this form is an expression of interest, not a confirmation of
              service availability.
            </p>
            <ul>
              <li>Healthcare providers, clinics, and health teams</li>
              <li>NGOs and humanitarian organizations</li>
              <li>Government and public agencies</li>
              <li>Shops, restaurants, and local businesses</li>
            </ul>
            <p className="lead-aside-contact">
              Prefer email? Reach us at{" "}
              <a href="mailto:info@diboruwa.com">info@diboruwa.com</a>.
            </p>
          </aside>
          <LeadForm formType="waitlist" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
