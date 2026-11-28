import Image from "next/image";
import ContactBanner from "@/components/contact-banner";
import HeroVideo from "@/components/hero-video";
import HomeScrollReveal from "@/components/home-scroll-reveal";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { audiences } from "@/lib/audiences";

const deliveryNeeds = [
  {
    title: "Health and medical supplies",
    description:
      "Explore routes that connect clinics, care teams, and the communities they serve.",
  },
  {
    title: "Humanitarian aid and essentials",
    description:
      "Consider delivery needs in places where distance or access makes ground routes difficult.",
  },
  {
    title: "Public-service deliveries",
    description:
      "Discuss delivery challenges with government and public-service partners.",
  },
  {
    title: "Shop and restaurant orders",
    description:
      "Explore how local businesses could reach customers across difficult routes.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <HomeScrollReveal />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="overview">
          <div className="hero-media">
            <Image
              className="hero-background"
              src="/hero-city-to-clinic-poster.jpg"
              alt="Diboruwa drone in flight above a city at sunset"
              fill
              priority
              sizes="100vw"
            />
            <HeroVideo />
          </div>
          <svg
            className="hero-route-lines"
            viewBox="0 0 1440 800"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="hero-route-track"
              d="M650 690 C790 580 820 650 940 530 S1160 350 1510 425"
            />
            <path
              className="hero-route-trace"
              pathLength="1"
              d="M650 690 C790 580 820 650 940 530 S1160 350 1510 425"
            />
            <circle className="hero-route-node" cx="650" cy="690" r="5" />
            <circle className="hero-route-node" cx="1242" cy="395" r="5" />
          </svg>
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <h1>
                Delivery that
                <br />
                <span>reaches further.</span>
              </h1>
              <p className="hero-description">
                We&apos;re developing drone delivery for communities,
                organizations, and local businesses, including places where
                everyday routes are difficult.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-primary hero-button"
                  href="/early-access"
                >
                  Get early access <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="text-link hero-text-link"
                  href="/who-we-serve"
                >
                  Who we serve <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="why-section" aria-labelledby="why-heading">
          <div className="page-width why-inner">
            <div className="why-copy home-reveal">
              <h2 id="why-heading">
                A delivery is never
                <br />
                <span>just a package.</span>
              </h2>
              <p>
                Behind every delivery is someone waiting for something they
                need. For clinics, aid teams, public services, and local
                businesses, distance and difficult routes can make getting
                essential goods where they need to go a real challenge.
              </p>
              <p>
                We believe better delivery starts by listening to the people
                who know those routes best—and understanding the need before
                deciding what might help.
              </p>
            </div>
            <figure
              aria-label="Illustration of a delivery route"
              className="why-route-card home-reveal"
            >
              <svg
                className="why-route-art"
                viewBox="0 0 520 300"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  className="why-route-grid-line"
                  d="M0 75H520M0 150H520M0 225H520"
                />
                <path
                  className="why-route-grid-line"
                  d="M130 0V300M260 0V300M390 0V300"
                />
                <path
                  className="why-route-path"
                  d="M42 232 C106 204 115 104 194 134 S286 213 344 127 S411 57 480 61"
                />
                <circle className="why-route-stop" cx="42" cy="232" r="8" />
                <circle
                  className="why-route-stop why-route-stop-end"
                  cx="480"
                  cy="61"
                  r="8"
                />
              </svg>
            </figure>
          </div>
        </section>

        <section
          className="section page-width process-section"
          id="who-we-serve"
        >
          <div className="section-heading home-reveal">
            <h2>
              Delivery partners,
              <br />
              <span>from local to remote.</span>
            </h2>
            <p className="section-intro">
              We&apos;re exploring delivery needs with communities,
              organizations, and businesses of every size.
            </p>
          </div>
          <div className="process-grid audience-grid">
            {audiences.map((audience, index) => (
              <article
                className="process-card home-reveal"
                key={audience.title}
              >
                <span className="step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`step-icon ${audience.accent}`} aria-hidden="true">
                  {audience.icon}
                </span>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
              </article>
            ))}
          </div>
          <a
            className="text-link audience-more-link home-reveal"
            href="/who-we-serve"
          >
            Explore who we serve <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="solutions-section" id="delivery-needs">
          <div className="page-width solutions-inner">
            <div className="solutions-copy home-reveal">
              <h2>
                Start with
                <br />
                <span>the delivery need.</span>
              </h2>
              <p className="section-intro">
                Every early-access conversation starts with what needs to move,
                who it serves, and where existing routes fall short.
              </p>
              <a className="text-link" href="/early-access">
                Share your delivery needs <span aria-hidden="true">↗</span>
              </a>
              <div className="solutions-image-wrap">
                <Image
                  className="solutions-image"
                  src="/Cargo Drone Over Northern Savanna-3.png"
                  alt="Diboruwa drone flying over a northern savanna landscape"
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 540px"
                />
              </div>
            </div>
            <div className="use-case-list">
              {deliveryNeeds.map((need, index) => (
                <article className="use-case home-reveal" key={need.title}>
                  <span className="use-case-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{need.title}</h3>
                    <p>{need.description}</p>
                  </div>
                  <span aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="approach-section" id="how-it-works">
          <div className="page-width approach-inner">
            <div className="approach-heading home-reveal">
              <div>
                <h2>
                  From a real need
                  <br />
                  <span>to what might work.</span>
                </h2>
              </div>
              <p>
                We&apos;re developing drone delivery. Here&apos;s what an
                early-access conversation can—and can&apos;t—mean today.
              </p>
            </div>

            <ol className="approach-steps">
              <li className="approach-step home-reveal">
                <span className="approach-step-number">01</span>
                <h3>Tell us what needs to move.</h3>
                <p>
                  Share who it serves, what needs delivering, and where the
                  current route is challenging.
                </p>
              </li>
              <li className="approach-step home-reveal">
                <span className="approach-step-number">02</span>
                <h3>Explore the route together.</h3>
                <p>
                  We&apos;ll learn about the service area and discuss whether
                  drone delivery might be relevant to the need.
                </p>
              </li>
              <li className="approach-step home-reveal">
                <span className="approach-step-number">03</span>
                <h3>Understand what comes next.</h3>
                <p>
                  Any next steps depend on technical, operational, and
                  regulatory requirements, so sharing a delivery need does not
                  guarantee service availability.
                </p>
              </li>
            </ol>

            <a
              className="button button-primary approach-action home-reveal"
              href="/early-access"
            >
              Share a delivery need <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <ContactBanner
          className="home-reveal"
          title={
            <>
              Tell us what
              <br />
              <span>needs to reach further.</span>
            </>
          }
          description="Share your service area and the delivery challenge your business or organization is working to solve."
          actionHref="/early-access"
          actionLabel="Join the waitlist"
          imageSrc="/Emerald Cargo Drone Over Nigerian Savanna.png"
          imageAlt="Emerald Diboruwa cargo drone over the Nigerian savanna"
        />
      </main>
      <SiteFooter />
    </>
  );
}
