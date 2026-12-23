import type { Metadata } from "next";
import LeadForm from "@/components/lead-form";
import PageIntroHero from "@/components/page-intro-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Get Early Access",
  description:
    "Join the Diboruwa early-access waitlist for organizations and businesses exploring drone delivery for hard-to-reach communities.",
};

export default function EarlyAccessPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageIntroHero
          title="Get early access to drone delivery."
          summary="Tell us what you need delivered and where. Join the Diboruwa waitlist for clinics, humanitarian teams, public agencies and local businesses."
          imageSrc="/early-access-diboruwa.jpg"
          imageAlt="Drone delivery opportunity for a community and local organization"
        />

        <section className="page-width lead-layout">
          <aside className="lead-aside">
            <h2>Who can join?</h2>
            <p>
              If your organization needs deliveries, especially to hard-to-reach
              locations, we would like to hear from you. Joining the waitlist
              expresses interest and does not confirm service availability.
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
