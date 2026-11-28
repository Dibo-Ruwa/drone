import type { Metadata } from "next";
import LeadForm from "@/components/lead-form";
import PageIntroHero from "@/components/page-intro-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact Diboruwa | Talk about delivery",
  description:
    "Contact Diboruwa about drone delivery, service areas, and the needs of your organization.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageIntroHero
          title="Let's talk delivery."
          summary="For general questions, partnerships, media, or other inquiries, tell us what you would like to discuss. You do not need to provide a service area."
          imageSrc="/contact-diboruwa.jpg"
          imageAlt="Diboruwa team discussing a delivery partnership"
        />

        <section className="page-width lead-layout">
          <aside className="lead-aside">
            <h2>How can we help?</h2>
            <p>
              Use this form for general questions or conversations that are not
              an early-access request. Share only the details relevant to your
              inquiry; a service area is not required.
            </p>
            <p className="contact-direct-email">
              <a href="mailto:info@diboruwa.com">info@diboruwa.com</a>
            </p>
            <ul>
              <li>General questions about Diboruwa</li>
              <li>Partnership or collaboration inquiries</li>
              <li>Media and other inquiries</li>
            </ul>
          </aside>
          <LeadForm formType="contact" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
