import type { Metadata } from "next";
import Image from "next/image";
import ContactBanner from "@/components/contact-banner";
import PageIntroHero from "@/components/page-intro-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "About Diboruwa | Delivery for hard-to-reach communities",
  description:
    "Learn how Diboruwa's experience in conventional ground delivery informs its work to develop drone delivery for hard-to-reach communities.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageIntroHero
          title="Our story began on the ground."
          summary="Diboruwa began with conventional ground delivery. Today, we're working toward new ways to connect hard-to-reach communities with essential deliveries."
          imageSrc="/about-diboruwa-team.jpg"
          imageAlt="Diboruwa delivery team working in a community"
        />

        <section className="about-story page-width">
          <div className="about-story-visual">
            <Image
              className="about-story-image"
              src="/about-ground-delivery.jpg"
              alt="Diboruwa's conventional ground delivery origins"
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 520px"
            />
          </div>
          <div className="about-copy">
            <h2>Delivery starts with understanding the route.</h2>
            <p>
              Our roots are in conventional ground delivery. That work gave us
              a practical understanding of the people, places, and challenges
              involved in getting deliveries where they need to go.
            </p>
            <p>
              We&apos;re bringing that perspective into drone delivery, with a
              focus on the needs of communities, organizations, and businesses
              serving hard-to-reach places.
            </p>
            <a className="text-link" href="/early-access">
              Explore early access <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="about-values-section">
          <div className="page-width">
            <div className="section-heading">
              <h2>
                Start with the people
                <br />
                <span>and the place.</span>
              </h2>
              <p className="section-intro">
                Every organization and service area has different needs. We
                want to understand those needs before discussing a delivery
                solution.
              </p>
            </div>
            <div className="process-grid">
              <article className="process-card">
                <span className="step-number">01</span>
                <h3>Listen to delivery partners</h3>
                <p>
                  Learn what communities, organizations, and local businesses
                  need to move.
                </p>
              </article>
              <article className="process-card">
                <span className="step-number">02</span>
                <h3>Understand the service area</h3>
                <p>
                  Consider the routes, communities, and access challenges
                  behind each delivery need.
                </p>
              </article>
              <article className="process-card">
                <span className="step-number">03</span>
                <h3>Shape what comes next</h3>
                <p>
                  Develop drone delivery around real delivery needs and
                  responsible partnerships.
                </p>
              </article>
            </div>
          </div>
        </section>

        <ContactBanner
          title={
            <>
              Let&apos;s talk about
              <br />
              <span>your delivery needs.</span>
            </>
          }
          description="Tell us about your business or organization and the communities or customers you serve."
          actionHref="/contact"
          actionLabel="Contact us"
          imageSrc="/Diboruwa Drone in Sunlit Workshop-1.png"
          imageAlt="Diboruwa drone in its sunlit workshop"
        />
      </main>
      <SiteFooter />
    </>
  );
}
