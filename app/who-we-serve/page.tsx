import type { Metadata } from "next";
import Image from "next/image";
import ContactBanner from "@/components/contact-banner";
import PageIntroHero from "@/components/page-intro-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { audiences } from "@/lib/audiences";

export const metadata: Metadata = {
  title: "Who We Serve | Diboruwa Drone Delivery",
  description:
    "Diboruwa is developing drone delivery for hard-to-reach communities and the people and businesses serving them, from clinics and aid groups to shops and restaurants.",
};

export default function WhoWeServePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageIntroHero
          title="Hard-to-reach places still have everyday needs."
          summary="From clinic and aid supplies to public-service deliveries and neighborhood shop or restaurant orders, we're developing drone delivery for communities where ground routes are difficult."
          imageSrc="/who-we-serve-hero.jpg"
          imageAlt="Community members and delivery partners in a hard-to-reach area"
          actionHref="/early-access"
          actionLabel="Get early access"
        />

        <section className="page-width audience-detail-grid">
          {audiences.map((audience) => (
            <article className="audience-detail-card" key={audience.title}>
              <div className="audience-detail-image">
                <Image
                  src={audience.imageSrc}
                  alt={audience.imageTitle}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 588px"
                />
              </div>
              <div className="audience-detail-copy">
                <h2>{audience.title}</h2>
                <p>{audience.detail}</p>
              </div>
            </article>
          ))}
        </section>

        <ContactBanner
          title={
            <>
              Have a delivery
              <br />
              <span>need to share?</span>
            </>
          }
          description="Tell us what you need delivered, who it serves, and where the route is difficult."
          actionHref="/early-access"
          actionLabel="Get early access"
        />
      </main>
      <SiteFooter />
    </>
  );
}
