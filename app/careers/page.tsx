import type { Metadata } from "next";
import Image from "next/image";
import CareerOpenings from "@/components/career-openings";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { careerRoles } from "@/lib/career-roles";

export const metadata: Metadata = {
  title: "Careers | Diboruwa Drone Delivery",
  description:
    "Discover Diboruwa's story, mission, and vision, and explore drone pilot, engineering, and internship opportunities.",
};

export default function CareersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="page-intro-section">
          <div className="page-width page-intro page-intro-grid careers-hero">
            <div className="page-intro-copy">
              <h1 className="page-title">
                Help write the next chapter of delivery.
              </h1>
              <p className="page-summary">
                We started on the ground. Now we&apos;re developing drone
                delivery for communities and organizations where the journey
                is difficult. Bring your skills, your questions, and your
                imagination—we have important work ahead.
              </p>
              <div className="careers-hero-actions">
                <a className="button button-primary" href="#open-roles">
                  Find your place <span aria-hidden="true">↓</span>
                </a>
                <a className="careers-hero-story-link" href="#our-story">
                  Follow our story
                </a>
              </div>
            </div>
            <div className="careers-hero-visual">
              <div className="careers-hero-frame">
                <Image
                  alt="Diboruwa delivery workspace with parcels and field equipment ready for dispatch"
                  className="careers-hero-image"
                  height={900}
                  priority
                  src="/careers-team-hero.png"
                  width={1200}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="careers-story-section" id="our-story">
          <div className="page-width">
            <div className="careers-story-intro">
              <h2>We know the road. Now we&apos;re exploring what comes next.</h2>
              <p>
                Diboruwa began with conventional ground delivery. That
                experience taught us to look beyond the package—to the route,
                the people, and the practical realities behind every handoff.
                We&apos;re bringing that grounded perspective to drone
                delivery for communities and organizations in hard-to-reach
                places.
              </p>
              <p>
                We&apos;re at the beginning of this work. The next chapter
                calls for people who are curious enough to imagine more and
                careful enough to test what works.
              </p>
            </div>

            <div className="careers-journey-grid">
              <article className="careers-journey-card">
                <h3>Delivery taught us to pay attention.</h3>
                <p>
                  Every route has its own people, conditions, and constraints.
                  Ground delivery gave us a practical place to start
                  understanding them.
                </p>
              </article>
              <article className="careers-journey-card">
                <h3>What if the route could change?</h3>
                <p>
                  In some places, distance and difficult roads make delivery
                  harder. We&apos;re exploring where drone delivery might offer
                  another option—not a one-size-fits-all answer.
                </p>
              </article>
              <article className="careers-journey-card">
                <h3>Turn possibility into practice.</h3>
                <p>
                  Pilots, engineers, and interns bring ideas into the field
                  through thoughtful preparation, testing, and learning
                  together.
                </p>
              </article>
            </div>

            <div className="careers-purpose-grid">
              <article className="careers-purpose-card">
                <h3>Make difficult routes easier to serve.</h3>
                <p>
                  Develop practical, responsible drone delivery that helps
                  organizations reach people and communities facing
                  challenging ground routes.
                </p>
              </article>
              <article className="careers-purpose-card">
                <h3>A future where distance is less of a barrier.</h3>
                <p>
                  Help create a future where essential goods can reach more
                  people, and where delivery options are shaped around the
                  needs of each community.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="careers-sdg-section">
          <div className="page-width">
            <div className="careers-sdg-heading">
              <div>
                <h2>Where our work may connect.</h2>
              </div>
              <p>
                Our goals have potential connections to the United Nations
                Sustainable Development Goals. These are areas to guide our
                thinking—not claims of measured impact or formal UN
                affiliation.
              </p>
            </div>

            <div className="careers-sdg-grid">
              <article className="careers-sdg-card">
                <p className="careers-sdg-number">03</p>
                <h3>Support access to essential health supplies.</h3>
                <p>
                  Explore delivery needs with clinics and health organizations,
                  where appropriate, and understand how difficult routes affect
                  access to essential items.
                </p>
                <a
                  className="text-link"
                  href="https://sdgs.un.org/goals/goal3"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Explore UN Goal 3 <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="careers-sdg-card">
                <p className="careers-sdg-number">09</p>
                <h3>Develop technology for real-world needs.</h3>
                <p>
                  Build and test drone delivery systems and operating
                  capabilities with attention to local context, safety, and
                  reliability.
                </p>
                <a
                  className="text-link"
                  href="https://sdgs.un.org/goals/goal9"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Explore UN Goal 9 <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="careers-sdg-card">
                <p className="careers-sdg-number">10</p>
                <h3>Listen to communities facing access barriers.</h3>
                <p>
                  Learn where distance and difficult routes make delivery
                  harder, and work with local partners to understand whether
                  new options could help.
                </p>
                <a
                  className="text-link"
                  href="https://sdgs.un.org/goals/goal10"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Explore UN Goal 10 <span aria-hidden="true">↗</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="page-width careers-openings" id="open-roles">
          <div className="section-heading">
            <h2>
              Bring your skills.
              <br />
              <span>Help shape what&apos;s next.</span>
            </h2>
            <p className="section-intro">
              Explore current openings in flight operations and engineering,
              including internship opportunities to learn through hands-on
              work.
            </p>
          </div>

          <CareerOpenings roles={careerRoles} />
        </section>

        <section className="page-width career-open-callout">
          <div className="career-open-callout-copy">
            <h2>There&apos;s more than one way to join the journey.</h2>
            <p>
              If you don&apos;t see the right role listed, email your resume
              to{" "}
              <a className="career-open-email" href="mailto:info@diboruwa.com">
                info@diboruwa.com
              </a>{" "}
              and tell us what you&apos;d love to contribute—and why you want
              to help build this next chapter.
            </p>
          </div>
          <a
            className="button career-open-callout-button"
            href="mailto:info@diboruwa.com?subject=Open%20application%20-%20Diboruwa%20Careers&body=I%27ve%20attached%20my%20resume.%20I%27d%20like%20to%20join%20Diboruwa%27s%20journey%20because..."
          >
            Email your resume <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
